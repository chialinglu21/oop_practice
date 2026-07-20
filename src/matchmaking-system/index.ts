import DistanceBasedReverseMatch from "./disatance-based-reverse-match";
import DistanceBaseMatch from "./distance-based-match";
import HabitBasedMatch from "./habit-based-match";
import HabitBasedReversMatch from "./habit-based-reverse-match";
import MatchmakingSystem from "./matchmaking-system";

export default function run() {
  // const matchMakingSystem = new MatchmakingSystem(new HabitBasedMatch());
  // const matchMakingSystem = new MatchmakingSystem(new HabitBasedReversMatch());
  // const matchMakingSystem = new MatchmakingSystem(new DistanceBaseMatch());
  const matchMakingSystem = new MatchmakingSystem(
    new DistanceBasedReverseMatch(),
  );

  matchMakingSystem.startMatch();
}
