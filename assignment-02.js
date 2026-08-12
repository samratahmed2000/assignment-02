function matchWinner(teamAGoals, teamBGoals) {
  if (typeof teamAGoals !== "number" || typeof teamBGoals !== "number") {
    return "Invalid";
  } else if (teamAGoals > teamBGoals) {
    return "Team A Won";
  } else if (teamAGoals < teamBGoals) {
    return "Team B Won";
  } else {
    return "Draw";
  }
}

function isElevatorSafe(weights) {
  if (!Array.isArray(weights)) {
    return "Invalid";
  }

  let totalWeight = 0;
  for (const weight of weights) {
    totalWeight += weight;
  }

  if (totalWeight <= 400) {
    return true;
  } else {
    return false;
  }
}

function calculateAiCost(tokensUsed) {
  if (typeof tokensUsed !== "number" || tokensUsed < 0) {
    return "Invalid";
  }

  let extraTokensUsed = tokensUsed - 500;
  let totalCost = Math.floor(extraTokensUsed / 100) * 5;

  if (tokensUsed <= 500) {
    return 0;
  } else {
    return totalCost;
  }
}

function topRatedRestaurant(restaurants) {
  if (!Array.isArray(restaurants) || restaurants.length === 0) {
    return "Invalid";
  }

  let topRestaurant = restaurants[0];

  for (const restaurant of restaurants) {
    if (restaurant.rating > topRestaurant.rating) {
      topRestaurant = restaurant;
    }
  }
  return topRestaurant.name.toUpperCase();
}

function averageResponseTime(times) {
  if (!Array.isArray(times) || times.length === 0) {
    return "Invalid";
  }

  let total = 0;
  for (const time of times) {
    if (typeof time !== "number") {
      return "Invalid";
    }
    total += time;
  }
  let average = total / times.length;

  return average;
}
