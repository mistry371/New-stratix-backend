import { catchAsync, NotFoundError } from '../middleware/errorHandler.js';

/**
 * Generic CRUD controller factory.
 * Generates getAll, getOne, create, update, delete handlers for any Mongoose model.
 * Reduces boilerplate across all resource controllers.
 *
 * @param {Model} Model - Mongoose model
 * @param {Object} options - Configuration
 * @param {string} options.resourceName - Human-readable name for errors
 * @param {string[]} options.searchFields - Fields to search in getAll
 * @param {string[]} options.populateFields - Fields to populate
 * @param {string} options.slugField - Field used for getBySlug
 */
export const createCrudController = (Model, options = {}) => {
  const {
    resourceName = 'Resource',
    searchFields = ['title', 'name'],
    populateFields = [],
    slugField = 'slug',
  } = options;

  /**
   * GET all with pagination, search, filter, sort.
   */
  const getAll = catchAsync(async (req, res) => {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = Math.min(parseInt(req.query.limit, 10) || 20, 100);
    const skip = (page - 1) * limit;

    // Build filter
    const filter = {};
    if (req.query.search && searchFields.length > 0) {
      const searchRegex = new RegExp(req.query.search, 'i');
      filter.$or = searchFields.map((f) => ({ [f]: searchRegex }));
    }
    if (req.query.category) filter.category = req.query.category;
    if (req.query.department) filter.department = req.query.department;
    if (req.query.status) filter.status = req.query.status;
    if (req.query.type) filter.type = req.query.type;
    if (req.query.isPublished !== undefined) filter.isPublished = req.query.isPublished === 'true';
    if (req.query.isFeatured !== undefined) filter.isFeatured = req.query.isFeatured === 'true';
    if (req.query.isActive !== undefined) filter.isActive = req.query.isActive === 'true';
    if (req.query.isApproved !== undefined) filter.isApproved = req.query.isApproved === 'true';
    if (req.query.page_filter) filter.page = req.query.page_filter;

    // Build sort
    let sort = '-createdAt';
    if (req.query.sort) {
      sort = req.query.sort;
    } else if (Model.schema.paths.order) {
      sort = 'order -createdAt';
    }

    let query = Model.find(filter).sort(sort).skip(skip).limit(limit);
    for (const field of populateFields) {
      query = query.populate(field);
    }

    const [docs, total] = await Promise.all([
      query.lean(),
      Model.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: docs,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      },
    });
  });

  /**
   * GET one by ID.
   */
  const getOne = catchAsync(async (req, res) => {
    let query = Model.findById(req.params.id);
    for (const field of populateFields) {
      query = query.populate(field);
    }
    const doc = await query;
    if (!doc) throw new NotFoundError(resourceName);
    res.json({ success: true, data: doc });
  });

  /**
   * GET one by slug.
   */
  const getBySlug = catchAsync(async (req, res) => {
    let query = Model.findOne({ [slugField]: req.params.slug });
    for (const field of populateFields) {
      query = query.populate(field);
    }
    const doc = await query;
    if (!doc) throw new NotFoundError(resourceName);

    // Increment views if applicable
    if (Model.schema.paths.views) {
      await Model.findByIdAndUpdate(doc._id, { $inc: { views: 1 } });
    }

    res.json({ success: true, data: doc });
  });

  /**
   * POST create new.
   */
  const create = catchAsync(async (req, res) => {
    const doc = await Model.create(req.body);
    res.status(201).json({ success: true, data: doc });
  });

  /**
   * PUT/PATCH update by ID.
   */
  const update = catchAsync(async (req, res) => {
    const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doc) throw new NotFoundError(resourceName);
    res.json({ success: true, data: doc });
  });

  /**
   * DELETE by ID.
   */
  const remove = catchAsync(async (req, res) => {
    const doc = await Model.findByIdAndDelete(req.params.id);
    if (!doc) throw new NotFoundError(resourceName);
    res.json({ success: true, message: `${resourceName} deleted` });
  });

  /**
   * PATCH reorder (bulk update order field).
   */
  const reorder = catchAsync(async (req, res) => {
    const { items } = req.body; // [{ id, order }]
    if (!Array.isArray(items)) {
      return res.status(400).json({ success: false, message: 'Items array required' });
    }
    await Promise.all(
      items.map(({ id, order }) => Model.findByIdAndUpdate(id, { order }))
    );
    res.json({ success: true, message: 'Order updated' });
  });

  return { getAll, getOne, getBySlug, create, update, remove, reorder };
};
