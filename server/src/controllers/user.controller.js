import bcrypt from "bcryptjs";
import { findById, updateById, save } from "../services/user.repository.js";

export const getProfile = (req, res) => {
  const { _id, username, email, name, phone, avatarUrl } = req.user;
  res.json({ id: _id, username, email, name, phone, avatarUrl });
};

export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, avatarUrl } = req.body;
    const user = await updateById(req.user._id, { name, phone, avatarUrl });
    res.json({
      id: user._id,
      username: user.username,
      email: user.email,
      name: user.name,
      phone: user.phone,
      avatarUrl: user.avatarUrl,
    });
  } catch (err) {
    next(err);
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const user = await findById(req.user._id);
    const isMatch = await user.matchPassword(oldPassword);
    if (!isMatch)
      return res.status(400).json({ message: "Old password is incorrect" });

    user.passwordHash = await bcrypt.hash(newPassword, 12);
    await save(user);

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    next(err);
  }
};
