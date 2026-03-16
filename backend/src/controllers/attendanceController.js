const Attendance = require('../models/Attendance');

// @route   POST /api/attendance/checkin
// @access  Employee
exports.checkIn = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existing = await Attendance.findOne({ employee: req.user._id, date: today });
    if (existing && existing.checkIn) {
      return res.status(400).json({ success: false, message: 'Already checked in today' });
    }

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;

    const record = await Attendance.findOneAndUpdate(
      { employee: req.user._id, date: today },
      { checkIn: timeStr, status: 'Present' },
      { upsert: true, new: true }
    );

    res.json({ success: true, message: 'Check-in recorded', record });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @route   POST /api/attendance/checkout
// @access  Employee
exports.checkOut = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const record = await Attendance.findOne({ employee: req.user._id, date: today });
    if (!record || !record.checkIn) {
      return res.status(400).json({ success: false, message: 'No check-in found for today' });
    }
    if (record.checkOut) {
      return res.status(400).json({ success: false, message: 'Already checked out today' });
    }

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;

    // Calculate hours worked
    const [inH, inM] = record.checkIn.split(':').map(Number);
    const hoursWorked = ((now.getHours() * 60 + now.getMinutes()) - (inH * 60 + inM)) / 60;

    record.checkOut = timeStr;
    record.hoursWorked = Math.round(hoursWorked * 100) / 100;
    await record.save();

    res.json({ success: true, message: 'Check-out recorded', record });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @route   GET /api/attendance/my
// @access  Employee - own attendance
exports.getMyAttendance = async (req, res) => {
  try {
    const { month, year } = req.query;
    const m = parseInt(month) || new Date().getMonth() + 1;
    const y = parseInt(year) || new Date().getFullYear();

    const start = new Date(y, m - 1, 1);
    const end = new Date(y, m, 0, 23, 59, 59);

    const records = await Attendance.find({
      employee: req.user._id,
      date: { $gte: start, $lte: end },
    }).sort({ date: 1 });

    const presentDays = records.filter(r => r.status === 'Present').length;
    const leaveDays = records.filter(r => r.status === 'Leave').length;
    const totalHours = records.reduce((sum, r) => sum + r.hoursWorked, 0);

    res.json({ success: true, records, summary: { presentDays, leaveDays, totalHours: Math.round(totalHours * 10) / 10 } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @route   GET /api/attendance/all
// @access  Admin
exports.getAllAttendance = async (req, res) => {
  try {
    const { employeeId, date, month, year } = req.query;
    const query = {};
    if (employeeId) query.employee = employeeId;

    if (date) {
      const d = new Date(date);
      d.setHours(0, 0, 0, 0);
      query.date = d;
    } else if (month && year) {
      const start = new Date(year, month - 1, 1);
      const end = new Date(year, month, 0, 23, 59, 59);
      query.date = { $gte: start, $lte: end };
    }

    const records = await Attendance.find(query)
      .populate('employee', 'name avatar department employeeId')
      .sort({ date: -1 });

    res.json({ success: true, records });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @route   POST /api/attendance/mark
// @access  Admin - mark attendance manually
exports.markAttendance = async (req, res) => {
  try {
    const { employeeId, date, status, checkIn, checkOut, note } = req.body;
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);

    const record = await Attendance.findOneAndUpdate(
      { employee: employeeId, date: d },
      { status, checkIn, checkOut, note },
      { upsert: true, new: true }
    ).populate('employee', 'name employeeId');

    res.json({ success: true, message: 'Attendance marked', record });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
