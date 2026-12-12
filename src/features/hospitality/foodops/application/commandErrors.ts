export class FoodOpsCommandError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'FoodOpsCommandError';
  }
}
