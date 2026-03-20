import { getLeaderBoard } from "../modules/LeaderboardModule.js";

// export const fetchLeaderBoard = async (req, res) => {
//   const data = await getLeaderboard();
//   try {
//     res.status(200).json(data);
//   } catch (error) {
//     res.json({ error: error.message });
//   }
// };

export const fetchLeaderBoard = async (req, res) => {
  try {
    const limit = req.params.limit;
    const user = req.user;
    const notes = await getLeaderBoard();
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
