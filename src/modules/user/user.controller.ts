import { Request, Response, NextFunction } from 'express';
import * as userService from './user.service';
import { supabaseAdmin } from '../../config/supabase';
// Storage helper will be used when file upload middleware is added
// import { uploadFile } from '../../lib/storage';

export async function getMe(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await userService.getUser(req.userId!);
    res.json({ status: 'success', data: user });
  } catch (err) {
    next(err);
  }
}

export async function updateMe(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await userService.updateUser(req.userId!, req.body);
    res.json({ status: 'success', data: user });
  } catch (err) {
    next(err);
  }
}

export async function updateAvatar(req: Request, res: Response, next: NextFunction) {
  try {
    // File handling would be done via multer or similar middleware in production
    // For now, accept a base64 encoded image or URL
    const { avatarUrl } = req.body;
    const user = await userService.updateAvatar(req.userId!, avatarUrl);
    res.json({ status: 'success', data: user });
  } catch (err) {
    next(err);
  }
}

export async function deleteMe(req: Request, res: Response, next: NextFunction) {
  try {
    // Delete from our DB
    await userService.deleteUser(req.userId!);
    // Delete from Supabase Auth
    await supabaseAdmin.auth.admin.deleteUser(req.userId!);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
