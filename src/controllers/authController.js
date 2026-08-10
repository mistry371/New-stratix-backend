import { Admin } from '../models/index.js';
import { catchAsync, UnauthorizedError } from '../middleware/errorHandler.js';
import { generateToken } from '../middleware/auth.js';

export const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email }).select('+password');
  if (!admin || !admin.isActive) {
    throw new UnauthorizedError('Invalid credentials');
  }

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) {
    throw new UnauthorizedError('Invalid credentials');
  }

  admin.lastLogin = new Date();
  await admin.save({ validateBeforeSave: false });

  const token = generateToken(admin);

  res.json({
    success: true,
    data: {
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        avatar: admin.avatar,
      },
    },
  });
});

export const getProfile = catchAsync(async (req, res) => {
  res.json({ success: true, data: req.admin });
});

export const updateProfile = catchAsync(async (req, res) => {
  const { name, avatar } = req.body;
  const admin = await Admin.findByIdAndUpdate(
    req.admin._id,
    { name, avatar },
    { new: true, runValidators: true }
  );
  res.json({ success: true, data: admin });
});

export const changePassword = catchAsync(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const admin = await Admin.findById(req.admin._id).select('+password');
  const isMatch = await admin.comparePassword(currentPassword);
  if (!isMatch) {
    throw new UnauthorizedError('Current password is incorrect');
  }

  admin.password = newPassword;
  await admin.save();

  const token = generateToken(admin);
  res.json({ success: true, data: { token }, message: 'Password changed' });
});

export const getDashboardStats = catchAsync(async (req, res) => {
  const [Lead, ContactMessage, Booking, Blog, Service, Portfolio] = await Promise.all([
    import('../models/Lead.js').then(m => m.default),
    import('../models/ContactMessage.js').then(m => m.default),
    import('../models/Booking.js').then(m => m.default),
    import('../models/Blog.js').then(m => m.default),
    import('../models/Service.js').then(m => m.default),
    import('../models/Portfolio.js').then(m => m.default),
  ]);

  const [
    totalLeads, newLeads, totalContacts, unreadContacts,
    totalBookings, pendingBookings, totalBlogs, totalServices, totalPortfolio
  ] = await Promise.all([
    Lead.countDocuments(),
    Lead.countDocuments({ status: 'new' }),
    ContactMessage.countDocuments(),
    ContactMessage.countDocuments({ status: 'unread' }),
    Booking.countDocuments(),
    Booking.countDocuments({ status: 'pending' }),
    Blog.countDocuments({ isPublished: true }),
    Service.countDocuments({ isPublished: true }),
    Portfolio.countDocuments({ isPublished: true }),
  ]);

  // Lead source distribution
  const leadSources = await Lead.aggregate([
    { $group: { _id: '$source', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ]);

  // Recent leads
  const recentLeads = await Lead.find().sort('-createdAt').limit(5).lean();

  // Recent contacts
  const recentContacts = await ContactMessage.find().sort('-createdAt').limit(5).lean();

  res.json({
    success: true,
    data: {
      overview: {
        totalLeads, newLeads, totalContacts, unreadContacts,
        totalBookings, pendingBookings, totalBlogs, totalServices, totalPortfolio,
      },
      leadSources,
      recentLeads,
      recentContacts,
    },
  });
});
