import { Request, Response, NextFunction } from 'express';
import * as authService from './auth.service';

export async function registerProfile(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await authService.registerProfile(req.body);
    res.status(201).json({ status: 'success', data: user });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await authService.getUserProfile(req.userId!);
    res.json({ status: 'success', data: user });
  } catch (err) {
    next(err);
  }
}
