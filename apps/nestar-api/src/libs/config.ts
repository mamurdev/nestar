import { Types } from 'mongoose';

export const availableAgentsSorts = ['createdAt', 'updatedAt', 'memberLikes', 'memberViews', 'memberRank'];

export const availableMembersSort = ['createdAt', 'updatedAt', 'memberLikes', 'memberViews'];

export const shapeIntoMongooseObjectId = (target: any) => {
  return typeof target === 'string' ? new Types.ObjectId(target) : target;
};
