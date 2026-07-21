interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

export const calculateExercises = (dailyExercises: number[], target: number): Result => {
  const periodLength = dailyExercises.length;
  const trainingDays = dailyExercises.filter(d => d > 0).length;
  const totalHours = dailyExercises.reduce((sum, hours) => sum + hours, 0);
  const average = periodLength === 0 ? 0 : totalHours / periodLength;
  const success = average >= target;
  
  let rating = 2;
  let ratingDescription = 'not too bad but could be better';
  
  if (average >= target) {
    rating = 3;
    ratingDescription = 'excellent work, you met your target';
  } else if (average < target * 0.5) {
    rating = 1;
    ratingDescription = 'you need to try much harder';
  }

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average
  };
};

if (require.main === module) {
  const target = Number(process.argv[2]);
  const dailyExercises = process.argv.slice(3).map(Number);
  
  if (!isNaN(target) && !dailyExercises.some(isNaN)) {
    console.log(calculateExercises(dailyExercises, target));
  } else {
    console.log('Provided values were not numbers!');
  }
}