import { Algorithm } from "@/lib/types";

const activitySelection: Algorithm = {
  slug: "activity-selection",
  name: "Activity Selection",
  category: "greedy",
  description:
    "A greedy algorithm that selects the maximum number of non-overlapping activities from a set of activities, each defined by a start and finish time.",
  timeComplexity: {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
  },
  spaceComplexity: "O(n)",
  explanation: `The Activity Selection problem is a classic optimization problem that serves as the textbook introduction to greedy algorithms. Given a set of n activities, each with a start time and a finish time, the goal is to select the maximum number of activities that do not overlap with each other. Two activities are compatible if one finishes before the other starts. This problem arises in many real-world scheduling scenarios, such as booking meeting rooms, scheduling jobs on a processor, or planning a day's itinerary.

The greedy strategy for this problem is remarkably simple and provably optimal: always select the activity that finishes earliest among the remaining compatible activities. The algorithm begins by sorting all activities by their finish times in ascending order. It then selects the first activity (the one that finishes earliest), and iterates through the remaining activities, selecting each one whose start time is greater than or equal to the finish time of the most recently selected activity.

Why does this greedy choice work? The key insight is that by choosing the activity that finishes earliest, we leave the maximum possible time remaining for other activities. If we were to choose an activity that finishes later, we could never do better -- we would occupy the same time slot or more, reducing our options for future selections. This is the greedy choice property: a locally optimal choice leads to a globally optimal solution.

More formally, the correctness of this algorithm can be proven by an exchange argument. Suppose there exists an optimal solution that does not include the activity with the earliest finish time. We can always swap the first activity in that optimal solution with the earliest-finishing activity without creating any conflicts (since the earliest-finishing activity ends no later), and the total count remains the same. This means there always exists an optimal solution that includes the greedy choice, and by induction, the greedy algorithm produces an optimal solution.

The sorting step dominates the time complexity at O(n log n). After sorting, the selection process is a single linear scan through the activities at O(n), giving an overall complexity of O(n log n). If the activities are already sorted by finish time, the algorithm runs in O(n) time.

The Activity Selection problem is important because it demonstrates when greedy algorithms succeed. Not all optimization problems can be solved greedily -- for example, the 0/1 Knapsack problem requires dynamic programming. The Activity Selection problem works with a greedy approach because it has both the greedy choice property and optimal substructure: after making the greedy choice, the remaining problem is a smaller instance of the same problem. Variants of this problem include weighted activity selection (where each activity has a value and we maximize total value), which requires dynamic programming, and interval graph coloring (scheduling all activities using the minimum number of rooms).`,
  pseudocode: `procedure activitySelection(activities[])
    // Each activity has a .start and .finish time
    sort activities by finish time in ascending order

    selected = [activities[0]]
    lastFinish = activities[0].finish

    for i = 1 to length(activities) - 1 do
        if activities[i].start >= lastFinish then
            add activities[i] to selected
            lastFinish = activities[i].finish
        end if
    end for

    return selected
end procedure`,
};

export default activitySelection;
