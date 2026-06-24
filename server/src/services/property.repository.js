import Property from "../models/property.model.js";

export const findAll = (filter) =>
  Property.find(filter)
    .populate("author", "username name avatarUrl")
    .sort({ createdAt: -1 });

export const findByAuthor = (authorId) =>
  Property.find({ author: authorId }).sort({ createdAt: -1 });

export const findById = (id) =>
  Property.findById(id).populate("author", "username name avatarUrl");

export const create = (data) => Property.create(data);

export const save = (property) => property.save();

export const remove = (property) => property.deleteOne();
