import HabitBasedMatch from "./habit-based-match";
import MatchmakingSystem from "./matchmaking-system";

export default function run(){
  const matchMakingSystem = new MatchmakingSystem(new HabitBasedMatch());

  matchMakingSystem.startMatch();
}
