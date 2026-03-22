const Lead = require("../Models/Lead");

const dashboard = async (req, res) => {
  if (!req.session.user) {
    return res.redirect("/login");
  }

  const search = req.query.search || "";

  const leads = await Lead.find({
    user: req.session.user._id,
    name: new RegExp(search, "i"),
  });

  const total = await Lead.countDocuments({ user: req.session.user._id });

  const newLeads = await Lead.countDocuments({
    user: req.session.user._id,
    status: "new",
  });

  const contacted = await Lead.countDocuments({
    user: req.session.user._id,
    status: "contacted",
  });

  const closed = await Lead.countDocuments({
    user: req.session.user._id,
    status: "closed",
  });

  res.render("Listings/Dashboard", {
    user: req.session.user,
    leads,
    newLeads,
    contacted,
    closed,
    total,
  });
};

const createLead = async (req, res) => {
  const { name, email, phone } = req.body;

  const lead = new Lead({
    name,
    email,
    phone,
    user: req.session.user._id,
  });

  await lead.save();
  res.redirect("/");
};

const updateLead = async (req, res) => {
  await Lead.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/");
};

const editForm = async (req, res) => {
  const lead = await Lead.findById(req.params.id);
  res.render("Listings/EditLead", { lead });
};

const deleteLead = async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.redirect("/");
};

module.exports = {
  dashboard,
  createLead,
  updateLead,
  editForm,
  deleteLead,
};