import { Request, Response, NextFunction } from 'express';
import * as onboardingService from './onboarding.service';

export async function basicInfo(req: Request, res: Response, next: NextFunction) {
  try {
    await onboardingService.updateBasicInfo(req.userId!, req.body);
    res.json({ status: 'success', message: 'Step 1 completed' });
  } catch (err) { next(err); }
}

export async function fitnessGoals(req: Request, res: Response, next: NextFunction) {
  try {
    await onboardingService.updateFitnessGoals(req.userId!, req.body);
    res.json({ status: 'success', message: 'Step 2 completed' });
  } catch (err) { next(err); }
}

export async function bodyMetrics(req: Request, res: Response, next: NextFunction) {
  try {
    await onboardingService.updateBodyMetrics(req.userId!, req.body);
    res.json({ status: 'success', message: 'Step 3 completed' });
  } catch (err) { next(err); }
}

export async function healthRestrictions(req: Request, res: Response, next: NextFunction) {
  try {
    await onboardingService.updateHealthRestrictions(req.userId!, req.body);
    res.json({ status: 'success', message: 'Step 4 completed' });
  } catch (err) { next(err); }
}

export async function workoutPrefs(req: Request, res: Response, next: NextFunction) {
  try {
    await onboardingService.updateWorkoutPrefs(req.userId!, req.body);
    res.json({ status: 'success', message: 'Step 5 completed' });
  } catch (err) { next(err); }
}

export async function nutrition(req: Request, res: Response, next: NextFunction) {
  try {
    await onboardingService.updateNutrition(req.userId!, req.body);
    res.json({ status: 'success', message: 'Step 6 completed' });
  } catch (err) { next(err); }
}

export async function trainerCode(req: Request, res: Response, next: NextFunction) {
  try {
    await onboardingService.updateTrainerCode(req.userId!, req.body);
    res.json({ status: 'success', message: 'Step 7 completed' });
  } catch (err) { next(err); }
}

export async function matchmaking(_req: Request, res: Response, next: NextFunction) {
  try {
    // Matchmaking is currently a simple query; animation is client-side
    res.json({ status: 'success', message: 'Matchmaking initiated' });
  } catch (err) { next(err); }
}

export async function suggestedTrainers(req: Request, res: Response, next: NextFunction) {
  try {
    const trainers = await onboardingService.getSuggestedTrainers(req.userId!);
    res.json({ status: 'success', data: trainers });
  } catch (err) { next(err); }
}

export async function chooseTrainer(req: Request, res: Response, next: NextFunction) {
  try {
    await onboardingService.chooseTrainer(req.userId!, req.body.trainerId);
    res.json({ status: 'success', message: 'Trainer selected' });
  } catch (err) { next(err); }
}

export async function status(req: Request, res: Response, next: NextFunction) {
  try {
    const onboarding = await onboardingService.getOnboardingStatus(req.userId!);
    res.json({ status: 'success', data: onboarding });
  } catch (err) { next(err); }
}
