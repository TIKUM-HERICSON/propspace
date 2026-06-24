import User from "../models/user.model.js";

export const findByEmailOrUsername = (email, username) =>
  User.findOne({ $or: [{ email }, { username }] });

export const findByEmail = (email) => User.findOne({ email });

export const findById = (id) => User.findById(id);

export const create = (data) => User.create(data);

export const updateById = (id, data) =>
  User.findByIdAndUpdate(id, data, { new: true, runValidators: true }).select(
    "-passwordHash",
  );

export const save = (user) => user.save();
