const Member = require("../models/Member");

// Create member
exports.createMember = async (req, res) => {
  try {
    const member = await Member.create(req.body);
    res.status(201).json(member);
  } catch (err) {
    if (err.code === 11000)
      return res.status(400).json({ message: "Email already exists" });

    if (err.name === "ValidationError")
      return res.status(400).json({ message: err.message });

    res.status(500).json({ message: "Server error" });
  }
};

// Get all members
exports.getMembers = async (req, res) => {
  try {
    const members = await Member.find();
    res.status(200).json(members);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get one member
exports.getMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member) return res.status(404).json({ message: "Member not found" });

    res.status(200).json(member);
  } catch (err) {
    res.status(400).json({ message: "Invalid member ID" });
  }
};

// Update member
exports.updateMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!member) return res.status(404).json({ message: "Member not found" });

    res.status(200).json(member);
  } catch (err) {
    if (err.code === 11000)
      return res.status(400).json({ message: "Email already exists" });

    res.status(400).json({ message: err.message });
  }
};

// Delete member
exports.deleteMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);

    if (!member) return res.status(404).json({ message: "Invalid member ID" });

    res.status(200).json({ message: "Member deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: "Invalid member ID" });
  }
};
