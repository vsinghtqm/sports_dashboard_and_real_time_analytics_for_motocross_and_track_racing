exports.createLapDataFormat = async (data) => {
  const racers = {};

  // Loop through the data and group by racer_id
  data.forEach((row) => {
    // If racer_id is not in the racers object, create a new entry
    if (!racers[row.racer_id]) {
      racers[row.racer_id] = {
        racer_id: row.racer_id,
        number: row.number,
        name: row.name,
        make: row.make,
        laps: [],
      };
    }
    // Add the lap info to the racer
    racers[row.racer_id].laps.push({
      lapindex: row.lapindex,
      time: row.time,
      s1: row.s1,
      s2: row.s2,
      s3: row.s3,
      s4: row.s4,
      s5: row.s5,
      speed: row.speed,
      pit: row.pit,
    });
  });

  // Convert the object back to an array
  const result = Object.values(racers);
  return result;
};

exports.analyzeRiders = async (riders) => {
  const [rider1, rider2] = riders;

  let overtakesR1 = 0,
    overtakesR2 = 0;
  let battlesR1 = 0,
    battlesR2 = 0;
  let attacksR1 = 0,
    attacksR2 = 0;
  let defensesR1 = 0,
    defensesR2 = 0;
  let successfulAttacksR1 = 0,
    successfulAttacksR2 = 0;
  let successfulDefensesR1 = 0,
    successfulDefensesR2 = 0;

  const totalLaps = Math.min(rider1.laps.length, rider2.laps.length);

  let previousLeader = null;
  let firstLapLeader = null;

  for (let i = 0; i < totalLaps; i++) {
    const lapIndex = i + 1;
    const time1 = parseFloat(await getLapTime(rider1, lapIndex));
    const time2 = parseFloat(await getLapTime(rider2, lapIndex));

    if (time1 == null || time2 == null) continue;

    const leader = time1 < time2 ? rider1.name : rider2.name;

    if (i === 0) {
      firstLapLeader = leader;
    } else {
      if (previousLeader && leader !== previousLeader) {
        if (leader === rider1.name) {
          overtakesR1++;
        } else {
          overtakesR2++;
        }
      }
    }

    // Battle if difference < 1 second
    const diff = Math.abs(time1 - time2);
    if (diff <= 1.0) {
      battlesR1++;
      battlesR2++;

      if (time1 < time2) {
        defensesR1++;
        attacksR2++;
      } else {
        defensesR2++;
        attacksR1++;
      }

      if (previousLeader && leader !== previousLeader) {
        if (leader === rider1.name) {
          successfulAttacksR1++;
        } else {
          successfulAttacksR2++;
        }
      } else {
        if (leader === rider1.name) {
          successfulDefensesR1++;
        } else {
          successfulDefensesR2++;
        }
      }
    }

    previousLeader = leader;
  }

  const result = [
    {
      name: rider1.name,
      number: rider1.number,
      overtakes: overtakesR1,
      positionGained: overtakesR1 - overtakesR2,
      openingLapPerformance:
        firstLapLeader === rider1.name ? "Good Start" : "Bad Start",
      battles: battlesR1,
      battleSuccessRate:
        battlesR1 > 0
          ? (
              ((successfulAttacksR1 + successfulDefensesR1) / battlesR1) *
              100
            ).toFixed(2) + "%"
          : "0%",
      attackingBattles: attacksR1,
      attackSuccessRate:
        attacksR1 > 0
          ? ((successfulAttacksR1 / attacksR1) * 100).toFixed(2) + "%"
          : "0%",
      defensiveBattles: defensesR1,
    },
    {
      name: rider2.name,
      number: rider2.number,
      overtakes: overtakesR2,
      positionGained: overtakesR2 - overtakesR1,
      openingLapPerformance:
        firstLapLeader === rider2.name ? "Good Start" : "Bad Start",
      battles: battlesR2,
      battleSuccessRate:
        battlesR2 > 0
          ? (
              ((successfulAttacksR2 + successfulDefensesR2) / battlesR2) *
              100
            ).toFixed(2) + "%"
          : "0%",
      attackingBattles: attacksR2,
      attackSuccessRate:
        attacksR2 > 0
          ? ((successfulAttacksR2 / attacksR2) * 100).toFixed(2) + "%"
          : "0%",
      defensiveBattles: defensesR2,
    },
  ];

  return result;
};

async function getLapTime(rider, lapIndex) {
  return rider.laps.find((lap) => lap.lapindex === lapIndex)?.time || null;
}
