import { useState, useEffect, useMemo, useRef } from "react";

// ─── COMPLETE PROBLEM DATABASE ─────────────────────────────────────────────
const PROBLEMS = [
  // ARRAYS
  {id:"a1",name:"Two Sum",url:"https://leetcode.com/problems/two-sum/",cat:"Arrays",diff:"Easy",lists:["Blind75","NeetCode150","GFG160"],companies:["Google","Amazon","Meta"],pattern:"Hash Map",tip:"Store complement in map. O(n)."},
  {id:"a2",name:"Best Time to Buy & Sell Stock",url:"https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",cat:"Arrays",diff:"Easy",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Microsoft"],pattern:"Sliding Window",tip:"Track min price, update max profit."},
  {id:"a3",name:"Contains Duplicate",url:"https://leetcode.com/problems/contains-duplicate/",cat:"Arrays",diff:"Easy",lists:["Blind75","NeetCode150"],companies:["Amazon"],pattern:"Hash Set",tip:"HashSet O(n) or sort O(n log n)."},
  {id:"a4",name:"Product of Array Except Self",url:"https://leetcode.com/problems/product-of-array-except-self/",cat:"Arrays",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Meta","Amazon","Microsoft"],pattern:"Prefix/Suffix",tip:"Left prefix pass + right suffix pass. No division."},
  {id:"a5",name:"Maximum Subarray (Kadane's)",url:"https://leetcode.com/problems/maximum-subarray/",cat:"Arrays",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Google","Amazon"],pattern:"Kadane's",tip:"Reset sum to 0 when negative. Track global max."},
  {id:"a6",name:"Maximum Product Subarray",url:"https://leetcode.com/problems/maximum-product-subarray/",cat:"Arrays",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google"],pattern:"DP",tip:"Track both min and max (negatives flip sign)."},
  {id:"a7",name:"3Sum",url:"https://leetcode.com/problems/3sum/",cat:"Arrays",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Google","Amazon","Meta"],pattern:"Two Pointers",tip:"Sort first. Fix one, two pointers for rest. Skip dups."},
  {id:"a8",name:"Container With Most Water",url:"https://leetcode.com/problems/container-with-most-water/",cat:"Arrays",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Google","Amazon"],pattern:"Two Pointers",tip:"Move the shorter height pointer inward."},
  {id:"a9",name:"Trapping Rain Water",url:"https://leetcode.com/problems/trapping-rain-water/",cat:"Arrays",diff:"Hard",lists:["Blind75","Striver","GFG160"],companies:["Google","Amazon","Meta"],pattern:"Two Pointers",tip:"Two ptr: track leftMax & rightMax. Water=min-height[i]."},
  {id:"a10",name:"Merge Intervals",url:"https://leetcode.com/problems/merge-intervals/",cat:"Arrays",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Google","Meta","Microsoft"],pattern:"Intervals",tip:"Sort by start. Merge if current start <= prev end."},
  {id:"a11",name:"Insert Interval",url:"https://leetcode.com/problems/insert-interval/",cat:"Arrays",diff:"Medium",lists:["Blind75","NeetCode150"],companies:["Google","Meta"],pattern:"Intervals",tip:"3 phases: non-overlap left, merge, non-overlap right."},
  {id:"a12",name:"Non-overlapping Intervals",url:"https://leetcode.com/problems/non-overlapping-intervals/",cat:"Arrays",diff:"Medium",lists:["NeetCode150","Striver"],companies:["Amazon"],pattern:"Greedy",tip:"Sort by end, keep if start >= prev end."},
  {id:"a13",name:"Subarray Sum Equals K",url:"https://leetcode.com/problems/subarray-sum-equals-k/",cat:"Arrays",diff:"Medium",lists:["Striver","GFG160"],companies:["Google","Meta"],pattern:"Prefix Sum",tip:"Prefix sum + hashmap: count sum[j]-sum[i]=k."},
  {id:"a14",name:"Next Permutation",url:"https://leetcode.com/problems/next-permutation/",cat:"Arrays",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"Array",tip:"Find rightmost ascending pair, swap with next larger, reverse suffix."},
  {id:"a15",name:"Sort Colors (Dutch Flag)",url:"https://leetcode.com/problems/sort-colors/",cat:"Arrays",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"Two Pointers",tip:"3 pointers lo/mid/hi. Dutch national flag algo."},
  {id:"a16",name:"Majority Element",url:"https://leetcode.com/problems/majority-element/",cat:"Arrays",diff:"Easy",lists:["Striver","GFG160"],companies:["Amazon"],pattern:"Boyer-Moore",tip:"Boyer-Moore voting: candidate & count."},
  {id:"a17",name:"Rotate Image 90°",url:"https://leetcode.com/problems/rotate-image/",cat:"Arrays",diff:"Medium",lists:["Blind75","Striver","GFG160"],companies:["Google","Meta"],pattern:"Matrix",tip:"Transpose then reverse each row."},
  {id:"a18",name:"Set Matrix Zeroes",url:"https://leetcode.com/problems/set-matrix-zeroes/",cat:"Arrays",diff:"Medium",lists:["Blind75","Striver"],companies:["Amazon","Microsoft"],pattern:"Matrix",tip:"Use first row/col as markers. Handle separately."},
  {id:"a19",name:"Find Minimum in Rotated Sorted Array",url:"https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",cat:"Arrays",diff:"Medium",lists:["Blind75","NeetCode150"],companies:["Microsoft","Amazon"],pattern:"Binary Search",tip:"Compare mid with right to determine sorted half."},
  {id:"a20",name:"Search in Rotated Sorted Array",url:"https://leetcode.com/problems/search-in-rotated-sorted-array/",cat:"Arrays",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Google","Meta","Amazon"],pattern:"Binary Search",tip:"One half always sorted. BS on sorted half."},
  // STRINGS
  {id:"s1",name:"Valid Anagram",url:"https://leetcode.com/problems/valid-anagram/",cat:"Strings",diff:"Easy",lists:["Blind75","NeetCode150"],companies:["Amazon","Meta"],pattern:"Hash Map",tip:"Count char frequency with array[26] or Counter."},
  {id:"s2",name:"Group Anagrams",url:"https://leetcode.com/problems/group-anagrams/",cat:"Strings",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google","Meta"],pattern:"Hash Map",tip:"Sort each string as key OR char count tuple."},
  {id:"s3",name:"Longest Substring Without Repeating",url:"https://leetcode.com/problems/longest-substring-without-repeating-characters/",cat:"Strings",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Amazon","Google","Meta"],pattern:"Sliding Window",tip:"Sliding window + set. Move left on duplicate."},
  {id:"s4",name:"Minimum Window Substring",url:"https://leetcode.com/problems/minimum-window-substring/",cat:"Strings",diff:"Hard",lists:["Blind75","NeetCode150","Striver"],companies:["Google","Meta"],pattern:"Sliding Window",tip:"Two hashmaps, have/need counters. Shrink when valid."},
  {id:"s5",name:"Valid Parentheses",url:"https://leetcode.com/problems/valid-parentheses/",cat:"Strings",diff:"Easy",lists:["Blind75","NeetCode150","GFG160"],companies:["Amazon","Google","Meta"],pattern:"Stack",tip:"Stack: push open brackets, pop & match close."},
  {id:"s6",name:"Longest Palindromic Substring",url:"https://leetcode.com/problems/longest-palindromic-substring/",cat:"Strings",diff:"Medium",lists:["Blind75","Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"Expand Center",tip:"Expand around center. O(n²) beats Manacher in interviews."},
  {id:"s7",name:"Palindromic Substrings",url:"https://leetcode.com/problems/palindromic-substrings/",cat:"Strings",diff:"Medium",lists:["Blind75","NeetCode150"],companies:["Amazon","Google"],pattern:"Expand Center",tip:"Expand from each center. Odd & even lengths."},
  {id:"s8",name:"Encode and Decode Strings",url:"https://leetcode.com/problems/encode-and-decode-strings/",cat:"Strings",diff:"Medium",lists:["Blind75","NeetCode150"],companies:["Google"],pattern:"String Design",tip:"Prefix each string with its length + delimiter."},
  {id:"s9",name:"Permutation in String",url:"https://leetcode.com/problems/permutation-in-string/",cat:"Strings",diff:"Medium",lists:["NeetCode150","Striver"],companies:["Amazon","Microsoft"],pattern:"Sliding Window",tip:"Fixed window of size len(s1). Compare char counts."},
  {id:"s10",name:"Longest Repeating Char Replacement",url:"https://leetcode.com/problems/longest-repeating-character-replacement/",cat:"Strings",diff:"Medium",lists:["Blind75","NeetCode150"],companies:["Google"],pattern:"Sliding Window",tip:"Window valid if (size-maxCount)<=k. Never shrink max."},
  {id:"s11",name:"Find All Anagrams in String",url:"https://leetcode.com/problems/find-all-anagrams-in-a-string/",cat:"Strings",diff:"Medium",lists:["GFG160"],companies:["Amazon"],pattern:"Sliding Window",tip:"Fixed window of size p. Compare frequency arrays."},
  // BINARY SEARCH
  {id:"bs1",name:"Binary Search",url:"https://leetcode.com/problems/binary-search/",cat:"Binary Search",diff:"Easy",lists:["NeetCode150","Striver"],companies:["All"],pattern:"Binary Search",tip:"lo<=hi, mid=(lo+hi)//2. Classic template."},
  {id:"bs2",name:"Koko Eating Bananas",url:"https://leetcode.com/problems/koko-eating-bananas/",cat:"Binary Search",diff:"Medium",lists:["NeetCode150","Striver"],companies:["Google"],pattern:"BS on Answer",tip:"BS on speed 1..max(piles). Check feasibility."},
  {id:"bs3",name:"Capacity to Ship in D Days",url:"https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",cat:"Binary Search",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon"],pattern:"BS on Answer",tip:"BS range: [max(weights), sum(weights)]."},
  {id:"bs4",name:"Search 2D Matrix",url:"https://leetcode.com/problems/search-a-2d-matrix/",cat:"Binary Search",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Microsoft"],pattern:"Binary Search",tip:"Treat as 1D: row=mid//n, col=mid%n."},
  {id:"bs5",name:"Find Peak Element",url:"https://leetcode.com/problems/find-peak-element/",cat:"Binary Search",diff:"Medium",lists:["NeetCode150","Striver","GFG160"],companies:["Google","Meta"],pattern:"Binary Search",tip:"If nums[mid]<nums[mid+1], peak is right. Else left."},
  {id:"bs6",name:"Median of Two Sorted Arrays",url:"https://leetcode.com/problems/median-of-two-sorted-arrays/",cat:"Binary Search",diff:"Hard",lists:["Blind75","Striver"],companies:["Google","Meta","Amazon"],pattern:"Binary Search",tip:"BS partition on smaller array. O(log min(m,n))."},
  {id:"bs7",name:"Aggressive Cows",url:"https://www.geeksforgeeks.org/aggressive-cows/",cat:"Binary Search",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Flipkart"],pattern:"BS on Answer",tip:"BS on minimum distance. Greedy feasibility."},
  {id:"bs8",name:"Single Element in Sorted Array",url:"https://leetcode.com/problems/single-element-in-a-sorted-array/",cat:"Binary Search",diff:"Medium",lists:["Striver"],companies:["Google"],pattern:"Binary Search",tip:"Check mid even/odd. Pair disruption logic."},
  {id:"bs9",name:"Time Based Key-Value Store",url:"https://leetcode.com/problems/time-based-key-value-store/",cat:"Binary Search",diff:"Medium",lists:["NeetCode150"],companies:["Google"],pattern:"Binary Search",tip:"BS on timestamp list per key."},
  // STACK
  {id:"st1",name:"Min Stack",url:"https://leetcode.com/problems/min-stack/",cat:"Stack",diff:"Medium",lists:["Blind75","NeetCode150"],companies:["Amazon","Google"],pattern:"Stack",tip:"Parallel min stack. Push current min alongside."},
  {id:"st2",name:"Daily Temperatures",url:"https://leetcode.com/problems/daily-temperatures/",cat:"Stack",diff:"Medium",lists:["NeetCode150","Striver","GFG160"],companies:["Amazon","Google"],pattern:"Monotonic Stack",tip:"Decreasing mono stack. Store indices."},
  {id:"st3",name:"Largest Rectangle in Histogram",url:"https://leetcode.com/problems/largest-rectangle-in-histogram/",cat:"Stack",diff:"Hard",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Google","Amazon"],pattern:"Monotonic Stack",tip:"Stack with index. Pop when shorter bar found."},
  {id:"st4",name:"Daily Temperatures NGE",url:"https://leetcode.com/problems/next-greater-element-i/",cat:"Stack",diff:"Easy",lists:["Striver","GFG160"],companies:["Amazon"],pattern:"Monotonic Stack",tip:"Mono stack + hashmap for NGE of each element."},
  {id:"st5",name:"Sum of Subarray Minimums",url:"https://leetcode.com/problems/sum-of-subarray-minimums/",cat:"Stack",diff:"Medium",lists:["Striver"],companies:["Amazon","Google"],pattern:"Monotonic Stack",tip:"Find prev/next smaller. Count subarrays per element."},
  {id:"st6",name:"Asteroid Collision",url:"https://leetcode.com/problems/asteroid-collision/",cat:"Stack",diff:"Medium",lists:["GFG160"],companies:["Amazon"],pattern:"Stack",tip:"Positive go in stack. Negative collide top positives."},
  {id:"st7",name:"Remove K Digits",url:"https://leetcode.com/problems/remove-k-digits/",cat:"Stack",diff:"Medium",lists:["Striver"],companies:["Google"],pattern:"Monotonic Stack",tip:"Increasing mono stack. Remove k larger digits."},
  // LINKED LIST
  {id:"ll1",name:"Reverse Linked List",url:"https://leetcode.com/problems/reverse-linked-list/",cat:"Linked List",diff:"Easy",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Amazon","Google","Meta"],pattern:"Linked List",tip:"Three pointers: prev,curr,next. Iterative."},
  {id:"ll2",name:"Merge Two Sorted Lists",url:"https://leetcode.com/problems/merge-two-sorted-lists/",cat:"Linked List",diff:"Easy",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google","Meta"],pattern:"Linked List",tip:"Dummy head. Compare, attach smaller."},
  {id:"ll3",name:"Linked List Cycle",url:"https://leetcode.com/problems/linked-list-cycle/",cat:"Linked List",diff:"Easy",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Amazon","Google"],pattern:"Fast/Slow",tip:"Floyd's: slow+=1, fast+=2. Cycle if meet."},
  {id:"ll4",name:"Find Duplicate Number",url:"https://leetcode.com/problems/find-the-duplicate-number/",cat:"Linked List",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google"],pattern:"Fast/Slow",tip:"Floyd's cycle on value-as-index graph."},
  {id:"ll5",name:"LRU Cache",url:"https://leetcode.com/problems/lru-cache/",cat:"Linked List",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Google","Amazon","Meta"],pattern:"Doubly LL+HashMap",tip:"HashMap + doubly linked list. O(1) all ops."},
  {id:"ll6",name:"Reorder List",url:"https://leetcode.com/problems/reorder-list/",cat:"Linked List",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Amazon","Meta"],pattern:"Fast/Slow",tip:"Find mid, reverse second half, merge alternately."},
  {id:"ll7",name:"Remove Nth from End",url:"https://leetcode.com/problems/remove-nth-node-from-end-of-list/",cat:"Linked List",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Amazon","Google"],pattern:"Two Pointers",tip:"Two pointers n apart. When fast=null, slow=target."},
  {id:"ll8",name:"Copy List with Random Pointer",url:"https://leetcode.com/problems/copy-list-with-random-pointer/",cat:"Linked List",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Microsoft"],pattern:"HashMap",tip:"Two passes: create nodes, assign pointers."},
  {id:"ll9",name:"Add Two Numbers",url:"https://leetcode.com/problems/add-two-numbers/",cat:"Linked List",diff:"Medium",lists:["Blind75","Striver","GFG160"],companies:["Amazon","Meta"],pattern:"Linked List",tip:"Simulate addition with carry. Handle lengths."},
  // TREES
  {id:"t1",name:"Invert Binary Tree",url:"https://leetcode.com/problems/invert-binary-tree/",cat:"Trees",diff:"Easy",lists:["Blind75","NeetCode150"],companies:["Google","Amazon"],pattern:"DFS",tip:"Swap left and right children recursively."},
  {id:"t2",name:"Max Depth of Binary Tree",url:"https://leetcode.com/problems/maximum-depth-of-binary-tree/",cat:"Trees",diff:"Easy",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Meta"],pattern:"DFS",tip:"1+max(depth(left), depth(right))."},
  {id:"t3",name:"Diameter of Binary Tree",url:"https://leetcode.com/problems/diameter-of-binary-tree/",cat:"Trees",diff:"Easy",lists:["NeetCode150","Striver","GFG160"],companies:["Google","Meta"],pattern:"DFS",tip:"left_depth+right_depth. Track global max."},
  {id:"t4",name:"Balanced Binary Tree",url:"https://leetcode.com/problems/balanced-binary-tree/",cat:"Trees",diff:"Easy",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon"],pattern:"DFS",tip:"Return -1 for unbalanced. O(n) bottom-up."},
  {id:"t5",name:"LCA of Binary Tree",url:"https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",cat:"Trees",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Google","Amazon","Meta"],pattern:"DFS",tip:"Both sides non-null = LCA. Return node if p or q."},
  {id:"t6",name:"Level Order Traversal",url:"https://leetcode.com/problems/binary-tree-level-order-traversal/",cat:"Trees",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"BFS",tip:"BFS. Level size snapshot from queue."},
  {id:"t7",name:"Binary Tree Right Side View",url:"https://leetcode.com/problems/binary-tree-right-side-view/",cat:"Trees",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Meta"],pattern:"BFS",tip:"BFS: take last element of each level."},
  {id:"t8",name:"Validate BST",url:"https://leetcode.com/problems/validate-binary-search-tree/",cat:"Trees",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Amazon","Google","Microsoft"],pattern:"DFS",tip:"Pass (min,max) bounds. Strictly within bounds."},
  {id:"t9",name:"Kth Smallest in BST",url:"https://leetcode.com/problems/kth-smallest-element-in-a-bst/",cat:"Trees",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Google","Amazon"],pattern:"Inorder DFS",tip:"Inorder traversal = sorted order. Return kth."},
  {id:"t10",name:"Binary Tree Max Path Sum",url:"https://leetcode.com/problems/binary-tree-maximum-path-sum/",cat:"Trees",diff:"Hard",lists:["Blind75","NeetCode150","Striver"],companies:["Google","Meta","Amazon"],pattern:"DFS",tip:"Through node = node+left+right. Return partial up."},
  {id:"t11",name:"Serialize/Deserialize BT",url:"https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",cat:"Trees",diff:"Hard",lists:["Blind75","NeetCode150"],companies:["Google","Meta"],pattern:"BFS/DFS",tip:"Preorder DFS + null markers. Index pointer for deser."},
  {id:"t12",name:"Construct BT Pre+Inorder",url:"https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",cat:"Trees",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google"],pattern:"DFS",tip:"Preorder[0]=root. Inorder split → subtrees."},
  {id:"t13",name:"Count Good Nodes in BT",url:"https://leetcode.com/problems/count-good-nodes-in-binary-tree/",cat:"Trees",diff:"Medium",lists:["NeetCode150"],companies:["Google"],pattern:"DFS",tip:"DFS passing max value seen so far."},
  // GRAPHS
  {id:"g1",name:"Number of Islands",url:"https://leetcode.com/problems/number-of-islands/",cat:"Graphs",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Amazon","Google","Meta"],pattern:"DFS/BFS Grid",tip:"DFS/BFS: mark '0'. Count DFS calls."},
  {id:"g2",name:"Clone Graph",url:"https://leetcode.com/problems/clone-graph/",cat:"Graphs",diff:"Medium",lists:["Blind75","NeetCode150"],companies:["Amazon","Meta"],pattern:"BFS/DFS",tip:"HashMap old→new. BFS/DFS to clone neighbors."},
  {id:"g3",name:"Pacific Atlantic Water Flow",url:"https://leetcode.com/problems/pacific-atlantic-water-flow/",cat:"Graphs",diff:"Medium",lists:["Blind75","NeetCode150"],companies:["Google","Meta"],pattern:"Multi-source BFS",tip:"BFS from both oceans inward. Intersection=answer."},
  {id:"g4",name:"Course Schedule I",url:"https://leetcode.com/problems/course-schedule/",cat:"Graphs",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Amazon","Google","Meta"],pattern:"Topological Sort",tip:"DFS cycle: unvisited/visiting/visited states."},
  {id:"g5",name:"Course Schedule II",url:"https://leetcode.com/problems/course-schedule-ii/",cat:"Graphs",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Google","Amazon"],pattern:"Topological Sort",tip:"Kahn's: BFS with in-degree count."},
  {id:"g6",name:"Redundant Connection",url:"https://leetcode.com/problems/redundant-connection/",cat:"Graphs",diff:"Medium",lists:["NeetCode150","Striver"],companies:["Amazon"],pattern:"Union Find",tip:"UF: edge connecting already-connected = redundant."},
  {id:"g7",name:"Word Ladder",url:"https://leetcode.com/problems/word-ladder/",cat:"Graphs",diff:"Hard",lists:["Blind75","Striver","GFG160"],companies:["Google","Amazon"],pattern:"BFS",tip:"BFS: replace each char, check wordSet."},
  {id:"g8",name:"Rotting Oranges",url:"https://leetcode.com/problems/rotting-oranges/",cat:"Graphs",diff:"Medium",lists:["NeetCode150","Striver","GFG160"],companies:["Amazon","Google"],pattern:"Multi-source BFS",tip:"Multi-source BFS from all rotten simultaneously."},
  {id:"g9",name:"Network Delay Time",url:"https://leetcode.com/problems/network-delay-time/",cat:"Graphs",diff:"Medium",lists:["NeetCode150","Striver"],companies:["Google","Amazon"],pattern:"Dijkstra",tip:"Dijkstra min-heap. Return max shortest path."},
  {id:"g10",name:"Accounts Merge",url:"https://leetcode.com/problems/accounts-merge/",cat:"Graphs",diff:"Medium",lists:["Striver","GFG160"],companies:["Google","Amazon"],pattern:"Union Find",tip:"UF by email. Group by root, sort, format."},
  {id:"g11",name:"Alien Dictionary",url:"https://leetcode.com/problems/alien-dictionary/",cat:"Graphs",diff:"Hard",lists:["Blind75","Striver"],companies:["Google","Meta","Amazon"],pattern:"Topological Sort",tip:"Build graph from adj word comparisons. Topo sort."},
  {id:"g12",name:"Swim in Rising Water",url:"https://leetcode.com/problems/swim-in-rising-water/",cat:"Graphs",diff:"Hard",lists:["NeetCode150"],companies:["Google"],pattern:"Dijkstra",tip:"Dijkstra: minimize max elevation on path."},
  {id:"g13",name:"Cheapest Flights K Stops",url:"https://leetcode.com/problems/cheapest-flights-within-k-stops/",cat:"Graphs",diff:"Medium",lists:["NeetCode150","Striver"],companies:["Amazon","Expedia"],pattern:"Bellman-Ford",tip:"Bellman-Ford k+1 iterations. Copy prices each iter."},
  // DP
  {id:"dp1",name:"Climbing Stairs",url:"https://leetcode.com/problems/climbing-stairs/",cat:"Dynamic Programming",diff:"Easy",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google"],pattern:"1D DP",tip:"dp[i]=dp[i-1]+dp[i-2]. Fibonacci pattern."},
  {id:"dp2",name:"House Robber",url:"https://leetcode.com/problems/house-robber/",cat:"Dynamic Programming",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google"],pattern:"1D DP",tip:"dp[i]=max(dp[i-1], dp[i-2]+nums[i])."},
  {id:"dp3",name:"House Robber II",url:"https://leetcode.com/problems/house-robber-ii/",cat:"Dynamic Programming",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google"],pattern:"1D DP",tip:"Run HouseRobber on [0..n-2] and [1..n-1]. Max."},
  {id:"dp4",name:"Coin Change",url:"https://leetcode.com/problems/coin-change/",cat:"Dynamic Programming",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Amazon","Google","Meta"],pattern:"Unbounded Knapsack",tip:"dp[i]=1+dp[i-coin] for each coin."},
  {id:"dp5",name:"Longest Increasing Subsequence",url:"https://leetcode.com/problems/longest-increasing-subsequence/",cat:"Dynamic Programming",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Google","Amazon"],pattern:"LIS",tip:"Patience sorting gives O(n log n)."},
  {id:"dp6",name:"Longest Common Subsequence",url:"https://leetcode.com/problems/longest-common-subsequence/",cat:"Dynamic Programming",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Google","Amazon","Meta"],pattern:"2D DP",tip:"Match: 1+dp[i-1][j-1]. Else: max(up,left)."},
  {id:"dp7",name:"Edit Distance",url:"https://leetcode.com/problems/edit-distance/",cat:"Dynamic Programming",diff:"Hard",lists:["Blind75","Striver","GFG160"],companies:["Google","Amazon","Meta"],pattern:"2D DP",tip:"3 ops: insert/delete/replace. Min of 3."},
  {id:"dp8",name:"Partition Equal Subset Sum",url:"https://leetcode.com/problems/partition-equal-subset-sum/",cat:"Dynamic Programming",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google"],pattern:"0/1 Knapsack",tip:"Target=sum//2. 0/1 knapsack. Can-reach target?"},
  {id:"dp9",name:"Target Sum",url:"https://leetcode.com/problems/target-sum/",cat:"Dynamic Programming",diff:"Medium",lists:["NeetCode150","Striver"],companies:["Amazon","Google"],pattern:"0/1 Knapsack",tip:"Reduce to subset sum: P=(sum+target)/2."},
  {id:"dp10",name:"Unique Paths",url:"https://leetcode.com/problems/unique-paths/",cat:"Dynamic Programming",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google"],pattern:"2D DP",tip:"dp[i][j]=dp[i-1][j]+dp[i][j-1]. Or combinatorics."},
  {id:"dp11",name:"Jump Game",url:"https://leetcode.com/problems/jump-game/",cat:"Dynamic Programming",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google"],pattern:"Greedy/DP",tip:"Track maxReach. If i>maxReach → false."},
  {id:"dp12",name:"Jump Game II",url:"https://leetcode.com/problems/jump-game-ii/",cat:"Dynamic Programming",diff:"Medium",lists:["Blind75","Striver","GFG160"],companies:["Amazon","Google"],pattern:"Greedy",tip:"Greedy: track currentEnd and farthest. Jump++."},
  {id:"dp13",name:"Word Break",url:"https://leetcode.com/problems/word-break/",cat:"Dynamic Programming",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google","Meta"],pattern:"DP",tip:"dp[i]=true if dp[j] && s[j:i] in wordDict."},
  {id:"dp14",name:"Burst Balloons",url:"https://leetcode.com/problems/burst-balloons/",cat:"Dynamic Programming",diff:"Hard",lists:["Blind75","NeetCode150"],companies:["Google"],pattern:"Interval DP",tip:"k = LAST balloon burst in [i,j]. O(n³)."},
  {id:"dp15",name:"Palindromic Substrings",url:"https://leetcode.com/problems/palindromic-substrings/",cat:"Dynamic Programming",diff:"Medium",lists:["Blind75","NeetCode150"],companies:["Amazon","Google"],pattern:"Expand Center",tip:"Expand around center. Count valid expansions."},
  {id:"dp16",name:"Longest Palindromic Subsequence",url:"https://leetcode.com/problems/longest-palindromic-subsequence/",cat:"Dynamic Programming",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"2D DP",tip:"LCS(s, reverse(s))."},
  // GREEDY
  {id:"gr1",name:"Gas Station",url:"https://leetcode.com/problems/gas-station/",cat:"Greedy",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google"],pattern:"Greedy",tip:"Start where cumulative sum was lowest."},
  {id:"gr2",name:"Partition Labels",url:"https://leetcode.com/problems/partition-labels/",cat:"Greedy",diff:"Medium",lists:["NeetCode150"],companies:["Amazon","Google"],pattern:"Greedy",tip:"Last occurrence map. Extend partition greedily."},
  {id:"gr3",name:"Valid Parenthesis String",url:"https://leetcode.com/problems/valid-parenthesis-string/",cat:"Greedy",diff:"Medium",lists:["NeetCode150"],companies:["Google","Amazon"],pattern:"Greedy",tip:"Track [min_open,max_open]. Prune if max<0."},
  {id:"gr4",name:"Candy Distribution",url:"https://leetcode.com/problems/candy/",cat:"Greedy",diff:"Hard",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"Greedy",tip:"Two passes L→R and R→L. Take max of both."},
  {id:"gr5",name:"N Meetings in One Room",url:"https://www.geeksforgeeks.org/n-meetings-in-one-room/",cat:"Greedy",diff:"Easy",lists:["Striver","GFG160"],companies:["Amazon","Flipkart"],pattern:"Greedy",tip:"Sort by end time. Pick if start > last end."},
  {id:"gr6",name:"Minimum Platforms",url:"https://www.geeksforgeeks.org/minimum-number-platforms-required-railwaylstation/",cat:"Greedy",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Flipkart"],pattern:"Greedy",tip:"Sort arrivals & departures. Two pointer."},
  // BACKTRACKING
  {id:"bt1",name:"Subsets",url:"https://leetcode.com/problems/subsets/",cat:"Backtracking",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google","Meta"],pattern:"Backtracking",tip:"Include or exclude each element. 2^n subsets."},
  {id:"bt2",name:"Permutations",url:"https://leetcode.com/problems/permutations/",cat:"Backtracking",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google","Meta"],pattern:"Backtracking",tip:"Swap at index i onwards. Or visited array."},
  {id:"bt3",name:"Combination Sum",url:"https://leetcode.com/problems/combination-sum/",cat:"Backtracking",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google"],pattern:"Backtracking",tip:"Same index for reuse. Prune if sum>target."},
  {id:"bt4",name:"Letter Combinations Phone",url:"https://leetcode.com/problems/letter-combinations-of-a-phone-number/",cat:"Backtracking",diff:"Medium",lists:["Blind75","NeetCode150"],companies:["Amazon","Google"],pattern:"Backtracking",tip:"Map digits to letters. Backtrack through options."},
  {id:"bt5",name:"Word Search",url:"https://leetcode.com/problems/word-search/",cat:"Backtracking",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google","Meta"],pattern:"Backtracking",tip:"DFS. Mark visited, unmark on backtrack."},
  {id:"bt6",name:"N-Queens",url:"https://leetcode.com/problems/n-queens/",cat:"Backtracking",diff:"Hard",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Google","Amazon"],pattern:"Backtracking",tip:"Sets for cols,pos-diag,neg-diag. Row by row."},
  {id:"bt7",name:"Palindrome Partitioning",url:"https://leetcode.com/problems/palindrome-partitioning/",cat:"Backtracking",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Google","Amazon"],pattern:"Backtracking",tip:"DFS: try all prefixes. If palindrome, recurse."},
  {id:"bt8",name:"Sudoku Solver",url:"https://leetcode.com/problems/sudoku-solver/",cat:"Backtracking",diff:"Hard",lists:["Striver","GFG160"],companies:["Google","Amazon"],pattern:"Backtracking",tip:"Try 1-9. Check row/col/box. Backtrack if stuck."},
  // HEAP
  {id:"h1",name:"Kth Largest Element",url:"https://leetcode.com/problems/kth-largest-element-in-an-array/",cat:"Heap",diff:"Medium",lists:["Blind75","NeetCode150","Striver","GFG160"],companies:["Amazon","Google","Meta"],pattern:"Min Heap",tip:"Min-heap of size k. O(n log k)."},
  {id:"h2",name:"Top K Frequent Elements",url:"https://leetcode.com/problems/top-k-frequent-elements/",cat:"Heap",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google","Meta"],pattern:"Bucket Sort",tip:"Bucket sort by frequency. O(n)."},
  {id:"h3",name:"Find Median from Data Stream",url:"https://leetcode.com/problems/find-median-from-data-stream/",cat:"Heap",diff:"Hard",lists:["Blind75","NeetCode150","Striver"],companies:["Google","Meta","Amazon"],pattern:"Two Heaps",tip:"Max-heap lower + min-heap upper. Balance sizes."},
  {id:"h4",name:"Task Scheduler",url:"https://leetcode.com/problems/task-scheduler/",cat:"Heap",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google"],pattern:"Greedy+Heap",tip:"Formula: (maxFreq-1)*(n+1)+countMaxFreq."},
  {id:"h5",name:"K Closest Points to Origin",url:"https://leetcode.com/problems/k-closest-points-to-origin/",cat:"Heap",diff:"Medium",lists:["NeetCode150"],companies:["Amazon","Google","Meta"],pattern:"Max Heap",tip:"Max-heap size k by x²+y². No sqrt needed."},
  {id:"h6",name:"Merge K Sorted Lists",url:"https://leetcode.com/problems/merge-k-sorted-lists/",cat:"Heap",diff:"Hard",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google","Meta"],pattern:"Min Heap",tip:"Min-heap (val,listIndex). Push next on pop."},
  // TRIE
  {id:"tr1",name:"Implement Trie",url:"https://leetcode.com/problems/implement-trie-prefix-tree/",cat:"Trie",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Google","Amazon","Meta"],pattern:"Trie",tip:"children[26] + isEnd. Insert/search/startsWith."},
  {id:"tr2",name:"Design Add & Search Words",url:"https://leetcode.com/problems/design-add-and-search-words-data-structure/",cat:"Trie",diff:"Medium",lists:["Blind75","NeetCode150"],companies:["Meta"],pattern:"Trie+DFS",tip:"'.' = DFS through all children."},
  {id:"tr3",name:"Word Search II",url:"https://leetcode.com/problems/word-search-ii/",cat:"Trie",diff:"Hard",lists:["Blind75","NeetCode150","Striver"],companies:["Google","Amazon","Meta"],pattern:"Trie+Backtracking",tip:"Trie from words. DFS on grid follow trie."},
  // ARRAYS EXTRA
  {id:"a21",name:"Spiral Matrix",url:"https://leetcode.com/problems/spiral-matrix/",cat:"Arrays",diff:"Medium",lists:["Blind75","Striver","GFG160"],companies:["Google","Amazon","Microsoft"],pattern:"Matrix Simulation",tip:"Use 4 boundaries: top/bottom/left/right. Shrink after each direction."},
  {id:"a22",name:"Spiral Matrix II",url:"https://leetcode.com/problems/spiral-matrix-ii/",cat:"Arrays",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"Matrix Simulation",tip:"Fill 1..n² using same boundary shrinking trick."},
  {id:"a23",name:"Pascal's Triangle",url:"https://leetcode.com/problems/pascals-triangle/",cat:"Arrays",diff:"Easy",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"DP",tip:"Each row: [1, prev[i-1]+prev[i], 1]. Build row by row."},
  {id:"a24",name:"Majority Element II",url:"https://leetcode.com/problems/majority-element-ii/",cat:"Arrays",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"Boyer-Moore",tip:"At most 2 candidates. Extended Boyer-Moore voting."},
  {id:"a25",name:"Missing Number",url:"https://leetcode.com/problems/missing-number/",cat:"Arrays",diff:"Easy",lists:["NeetCode150","Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"Math",tip:"Expected sum = n*(n+1)/2. Subtract actual sum."},
  {id:"a26",name:"First Missing Positive",url:"https://leetcode.com/problems/first-missing-positive/",cat:"Arrays",diff:"Hard",lists:["Blind75","NeetCode150","Striver"],companies:["Google","Amazon"],pattern:"Index Hashing",tip:"Use index as hash. Place nums[i] at index nums[i]-1."},
  {id:"a27",name:"Find All Duplicates in Array",url:"https://leetcode.com/problems/find-all-duplicates-in-an-array/",cat:"Arrays",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"Index Hashing",tip:"Negate value at index abs(num)-1. Already negative = duplicate."},
  {id:"a28",name:"Rotate Array",url:"https://leetcode.com/problems/rotate-array/",cat:"Arrays",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"Array Reversal",tip:"Reverse all, reverse first k, reverse last n-k."},
  {id:"a29",name:"Count Inversions",url:"https://www.geeksforgeeks.org/counting-inversions/",cat:"Arrays",diff:"Medium",lists:["Striver","GFG160"],companies:["Google","Amazon","Flipkart"],pattern:"Merge Sort",tip:"Count during merge: when right < left, add mid-i+1 inversions."},
  {id:"a30",name:"Subarray with Given XOR",url:"https://www.geeksforgeeks.org/count-number-subarrays-given-xor/",cat:"Arrays",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Samsung"],pattern:"Prefix XOR",tip:"Prefix XOR + hashmap. Count prefix[j] XOR k = prefix[i]."},
  {id:"a31",name:"4Sum",url:"https://leetcode.com/problems/4sum/",cat:"Arrays",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"Two Pointers",tip:"Extend 3Sum: fix two outer loops, two pointers inside. Skip dups carefully."},
  {id:"a32",name:"Longest Consecutive Sequence",url:"https://leetcode.com/problems/longest-consecutive-sequence/",cat:"Arrays",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Google","Amazon"],pattern:"Hash Set",tip:"Add all to set. Only start from nums with no num-1. Count forward."},
  {id:"a33",name:"Find Duplicate in Array",url:"https://leetcode.com/problems/find-the-duplicate-number/",cat:"Arrays",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"Fast/Slow Pointer",tip:"Floyd's cycle detection on value-as-pointer graph."},
  {id:"a34",name:"Maximum Points on Line",url:"https://leetcode.com/problems/max-points-on-a-line/",cat:"Arrays",diff:"Hard",lists:["Striver"],companies:["Google","Amazon"],pattern:"HashMap",tip:"For each point, store slope as reduced fraction gcd. Max slope freq."},
  {id:"a35",name:"Grid Unique Paths",url:"https://leetcode.com/problems/unique-paths/",cat:"Arrays",diff:"Medium",lists:["NeetCode150","Striver","GFG160"],companies:["Amazon","Google"],pattern:"DP/Math",tip:"C(m+n-2, m-1) combinatorics OR dp[i][j]=dp[i-1][j]+dp[i][j-1]."},
  // STRINGS EXTRA
  {id:"s12",name:"Minimum Bracket Reversals",url:"https://www.geeksforgeeks.org/minimum-number-of-bracket-reversals-needed-to-make-an-expression-balanced/",cat:"Strings",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Samsung"],pattern:"Stack/Greedy",tip:"After cancelling pairs, left with a '}...' + '{...'. Math formula on remainder."},
  {id:"s13",name:"Roman to Integer",url:"https://leetcode.com/problems/roman-to-integer/",cat:"Strings",diff:"Easy",lists:["Striver","GFG160"],companies:["Amazon","Google","Microsoft"],pattern:"String Parsing",tip:"If current < next, subtract. Else add."},
  {id:"s14",name:"Integer to Roman",url:"https://leetcode.com/problems/integer-to-roman/",cat:"Strings",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"Greedy",tip:"Prestore values+symbols desc. Greedily subtract largest fitting symbol."},
  {id:"s15",name:"Count Palindromic Subsequences",url:"https://leetcode.com/problems/count-different-palindromic-subsequences/",cat:"Strings",diff:"Hard",lists:["Striver"],companies:["Google"],pattern:"Interval DP",tip:"dp[i][j] = palindromic subseq in s[i..j]. Handle 4 cases per char."},
  {id:"s16",name:"String to Integer (atoi)",url:"https://leetcode.com/problems/string-to-integer-atoi/",cat:"Strings",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"String Parsing",tip:"Trim, handle sign, iterate digits carefully. Clamp to INT_MIN/MAX."},
  {id:"s17",name:"Multiply Strings",url:"https://leetcode.com/problems/multiply-strings/",cat:"Strings",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"String Arithmetic",tip:"Simulate grade-school multiplication. Result[i+j] += d1*d2."},
  {id:"s18",name:"Largest Number",url:"https://leetcode.com/problems/largest-number/",cat:"Strings",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"Custom Sort",tip:"Custom comparator: compare a+b vs b+a as strings."},
  {id:"s19",name:"Count & Say",url:"https://leetcode.com/problems/count-and-say/",cat:"Strings",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"Simulation",tip:"Simulate: count consecutive same chars, build next string."},
  {id:"s20",name:"Reverse Words in String",url:"https://leetcode.com/problems/reverse-words-in-a-string/",cat:"Strings",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Microsoft","Meta"],pattern:"Two Pointers",tip:"Split on spaces, reverse list, rejoin. Handle multiple spaces."},
  {id:"s21",name:"Anagram Check",url:"https://www.geeksforgeeks.org/check-whether-two-strings-are-anagram-of-each-other/",cat:"Strings",diff:"Easy",lists:["GFG160"],companies:["Amazon","Flipkart"],pattern:"Frequency Count",tip:"Count freq array[26]. Check all zeros."},
  {id:"s22",name:"KMP Pattern Search",url:"https://www.geeksforgeeks.org/kmp-algorithm-for-pattern-searching/",cat:"Strings",diff:"Hard",lists:["Striver","GFG160"],companies:["Google","Amazon"],pattern:"KMP",tip:"Build LPS array first. Use it to skip unnecessary comparisons. O(n+m)."},
  {id:"s23",name:"Z-Algorithm",url:"https://www.geeksforgeeks.org/z-algorithm-linear-time-pattern-searching-algorithm/",cat:"Strings",diff:"Hard",lists:["Striver"],companies:["Google"],pattern:"Z-Function",tip:"Z[i] = length of longest match with prefix. Linear time pattern search."},
  // BINARY SEARCH EXTRA
  {id:"bs10",name:"Book Allocation Problem",url:"https://www.geeksforgeeks.org/allocate-minimum-number-pages/",cat:"Binary Search",diff:"Hard",lists:["Striver","GFG160"],companies:["Amazon","Flipkart"],pattern:"BS on Answer",tip:"BS on max pages [max(arr), sum(arr)]. Greedy check feasibility."},
  {id:"bs11",name:"Painter's Partition Problem",url:"https://www.geeksforgeeks.org/painters-partition-problem/",cat:"Binary Search",diff:"Hard",lists:["Striver","GFG160"],companies:["Amazon","Flipkart"],pattern:"BS on Answer",tip:"Same as book allocation. BS on time, greedy assign painters."},
  {id:"bs12",name:"Sqrt(x)",url:"https://leetcode.com/problems/sqrtx/",cat:"Binary Search",diff:"Easy",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"Binary Search",tip:"BS on 1..x. Find largest m where m*m <= x."},
  {id:"bs13",name:"Search in 2D Matrix II",url:"https://leetcode.com/problems/search-a-2d-matrix-ii/",cat:"Binary Search",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"Matrix Search",tip:"Start top-right. Go left if too big, down if too small."},
  {id:"bs14",name:"Minimum in Rotated Array II (dups)",url:"https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/",cat:"Binary Search",diff:"Hard",lists:["Striver"],companies:["Amazon"],pattern:"Binary Search",tip:"When mid==right, right--. Can't determine side. O(n) worst."},
  {id:"bs15",name:"Row with Maximum Ones",url:"https://www.geeksforgeeks.org/find-the-row-with-maximum-number-1s/",cat:"Binary Search",diff:"Easy",lists:["Striver","GFG160"],companies:["Amazon"],pattern:"Binary Search",tip:"For each row, BS to find first 1. Track max count and row index."},
  // STACK EXTRA
  {id:"st8",name:"Online Stock Span",url:"https://leetcode.com/problems/online-stock-span/",cat:"Stack",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"Monotonic Stack",tip:"Decreasing stack. Span = sum of all popped spans + 1."},
  {id:"st9",name:"Maximum Width Ramp",url:"https://leetcode.com/problems/maximum-width-ramp/",cat:"Stack",diff:"Medium",lists:["Striver"],companies:["Amazon"],pattern:"Monotonic Stack",tip:"Build decreasing stack of indices. Scan right to left for widest ramp."},
  {id:"st10",name:"Trapping Rain Water (Stack)",url:"https://leetcode.com/problems/trapping-rain-water/",cat:"Stack",diff:"Hard",lists:["Striver","GFG160"],companies:["Google","Amazon","Meta"],pattern:"Monotonic Stack",tip:"Stack version: pop when taller bar found. Width = current-stack.top-1."},
  {id:"st11",name:"Celebrity Problem",url:"https://www.geeksforgeeks.org/the-celebrity-problem/",cat:"Stack",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Flipkart"],pattern:"Stack/Two Pointer",tip:"Stack: push all. Pop two, eliminate non-celebrity. Verify candidate."},
  // LINKED LIST EXTRA
  {id:"ll10",name:"Flatten a Multilevel DLL",url:"https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/",cat:"Linked List",diff:"Medium",lists:["Striver"],companies:["Amazon","Microsoft"],pattern:"DFS/Iteration",tip:"When child found, insert child list between curr and curr.next."},
  {id:"ll11",name:"Intersection of Two LL",url:"https://leetcode.com/problems/intersection-of-two-linked-lists/",cat:"Linked List",diff:"Easy",lists:["Striver","GFG160"],companies:["Amazon","Meta"],pattern:"Two Pointers",tip:"When pointer reaches end, redirect to other list head. They meet at intersection."},
  {id:"ll12",name:"Sort Linked List",url:"https://leetcode.com/problems/sort-list/",cat:"Linked List",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"Merge Sort",tip:"Find mid with slow/fast. Merge sort both halves. O(n log n)."},
  {id:"ll13",name:"Rotate Linked List",url:"https://leetcode.com/problems/rotate-list/",cat:"Linked List",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"Linked List",tip:"Find length. Make circular. Break at (length - k%length - 1)th node."},
  {id:"ll14",name:"Palindrome Linked List",url:"https://leetcode.com/problems/palindrome-linked-list/",cat:"Linked List",diff:"Easy",lists:["Striver","GFG160"],companies:["Amazon","Meta"],pattern:"Fast/Slow",tip:"Find mid, reverse second half, compare. Restore if needed."},
  {id:"ll15",name:"Delete Without Head Ptr",url:"https://www.geeksforgeeks.org/delete-a-node-from-linked-list-without-head-pointer/",cat:"Linked List",diff:"Easy",lists:["Striver","GFG160"],companies:["Amazon","Flipkart"],pattern:"Linked List",tip:"Copy next node's data and next pointer to current node. Delete next."},
  // TREES EXTRA
  {id:"t14",name:"Boundary Traversal of BT",url:"https://www.geeksforgeeks.org/boundary-traversal-of-binary-tree/",cat:"Trees",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"DFS",tip:"Left boundary (no leaves) + all leaves + right boundary (no leaves, reversed)."},
  {id:"t15",name:"Vertical Order Traversal",url:"https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/",cat:"Trees",diff:"Hard",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"BFS+HashMap",tip:"BFS with (row,col). Group by col, sort within by row then val."},
  {id:"t16",name:"Symmetric Tree",url:"https://leetcode.com/problems/symmetric-tree/",cat:"Trees",diff:"Easy",lists:["Striver","GFG160","NeetCode150"],companies:["Amazon","Microsoft"],pattern:"DFS",tip:"Check mirror: left.val==right.val AND left.left==right.right recursively."},
  {id:"t17",name:"Children Sum Property",url:"https://www.geeksforgeeks.org/check-children-sum-property-in-a-binary-tree/",cat:"Trees",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Flipkart"],pattern:"DFS",tip:"node.val = left.val + right.val for all non-leaf nodes."},
  {id:"t18",name:"Morris Inorder Traversal",url:"https://leetcode.com/problems/binary-tree-inorder-traversal/",cat:"Trees",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"Morris Traversal",tip:"O(1) space: thread right pointer of inorder predecessor to curr."},
  {id:"t19",name:"Flatten BT to Linked List",url:"https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",cat:"Trees",diff:"Medium",lists:["Blind75","Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"DFS",tip:"Connect right of rightmost-left node to current right."},
  {id:"t20",name:"All Nodes at Distance K",url:"https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/",cat:"Trees",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"BFS+DFS",tip:"Build parent map with DFS. BFS from target for K steps."},
  {id:"t21",name:"Time to Burn Binary Tree",url:"https://www.geeksforgeeks.org/time-to-burn-a-tree-starting-from-a-leaf-node/",cat:"Trees",diff:"Hard",lists:["Striver","GFG160"],companies:["Amazon","Flipkart"],pattern:"BFS+DFS",tip:"Similar to All Nodes Distance K. BFS from fire start. Track parent pointers."},
  {id:"t22",name:"Count Nodes in Complete BT",url:"https://leetcode.com/problems/count-complete-tree-nodes/",cat:"Trees",diff:"Easy",lists:["Striver"],companies:["Amazon","Google"],pattern:"Binary Search",tip:"O(log²n): if leftH==rightH return 2^h-1. Else recurse both sides."},
  // GRAPHS EXTRA
  {id:"g14",name:"Detect Cycle in Undirected Graph",url:"https://www.geeksforgeeks.org/detect-cycle-undirected-graph/",cat:"Graphs",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"BFS/DFS/UF",tip:"DFS: visited + parent check. BFS: queue with parent. UF: find before union."},
  {id:"g15",name:"Detect Cycle in Directed Graph",url:"https://www.geeksforgeeks.org/detect-cycle-in-a-graph/",cat:"Graphs",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"DFS Colors",tip:"3 states: unvisited/in-stack/done. Back edge to in-stack node = cycle."},
  {id:"g16",name:"Flood Fill",url:"https://leetcode.com/problems/flood-fill/",cat:"Graphs",diff:"Easy",lists:["Striver","GFG160","NeetCode150"],companies:["Amazon","Meta"],pattern:"BFS/DFS Grid",tip:"DFS/BFS from source. Replace old color with new."},
  {id:"g17",name:"01 Matrix (Distance to 0)",url:"https://leetcode.com/problems/01-matrix/",cat:"Graphs",diff:"Medium",lists:["Striver","GFG160","NeetCode150"],companies:["Amazon","Google"],pattern:"Multi-source BFS",tip:"Multi-source BFS from all 0s simultaneously. Update distance."},
  {id:"g18",name:"Surrounded Regions",url:"https://leetcode.com/problems/surrounded-regions/",cat:"Graphs",diff:"Medium",lists:["Striver","NeetCode150"],companies:["Amazon","Google"],pattern:"BFS/DFS Grid",tip:"Mark O's connected to border as safe. Flip rest to X."},
  {id:"g19",name:"Number of Enclaves",url:"https://leetcode.com/problems/number-of-enclaves/",cat:"Graphs",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon"],pattern:"BFS/DFS Grid",tip:"BFS from boundary land cells. Count remaining land cells."},
  {id:"g20",name:"Bipartite Graph Check",url:"https://leetcode.com/problems/is-graph-bipartite/",cat:"Graphs",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"BFS Coloring",tip:"2-color BFS. If adjacent same color → not bipartite."},
  {id:"g21",name:"Shortest Path in DAG",url:"https://www.geeksforgeeks.org/shortest-path-for-directed-acyclic-graphs/",cat:"Graphs",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Flipkart"],pattern:"Topological Sort",tip:"Topo sort + relax edges in order. O(V+E)."},
  {id:"g22",name:"Shortest Path in Undirected (Unit Weight)",url:"https://www.geeksforgeeks.org/shortest-path-unweighted-graph/",cat:"Graphs",diff:"Easy",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"BFS",tip:"BFS from source. Distance array. First time = shortest."},
  {id:"g23",name:"Floyd Warshall",url:"https://www.geeksforgeeks.org/floyd-warshall-algorithm-dp-16/",cat:"Graphs",diff:"Medium",lists:["Striver","GFG160"],companies:["Google","Amazon"],pattern:"All-Pairs SP",tip:"dp[i][j] = min(dp[i][j], dp[i][k]+dp[k][j]) for all k. O(V³)."},
  {id:"g24",name:"Bellman Ford Algorithm",url:"https://www.geeksforgeeks.org/bellman-ford-algorithm-dp-23/",cat:"Graphs",diff:"Medium",lists:["Striver","GFG160"],companies:["Google","Amazon"],pattern:"Bellman-Ford",tip:"Relax all edges V-1 times. V-th relaxation = negative cycle."},
  {id:"g25",name:"Prim's MST Algorithm",url:"https://www.geeksforgeeks.org/prims-minimum-spanning-tree-mst-greedy-algo-5/",cat:"Graphs",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"MST",tip:"Min-heap: pick min weight edge to unvisited. O((V+E)logV)."},
  {id:"g26",name:"Kruskal's MST Algorithm",url:"https://www.geeksforgeeks.org/kruskals-minimum-spanning-tree-algorithm-greedy-algo-2/",cat:"Graphs",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"MST+Union Find",tip:"Sort edges by weight. UF to avoid cycles. Greedy pick. O(E log E)."},
  // DP EXTRA
  {id:"dp17",name:"0/1 Knapsack",url:"https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/",cat:"Dynamic Programming",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Flipkart","Microsoft"],pattern:"0/1 Knapsack",tip:"dp[i][w] = max(exclude item_i, include item_i if weight fits)."},
  {id:"dp18",name:"Unbounded Knapsack",url:"https://www.geeksforgeeks.org/unbounded-knapsack-repetition-items-allowed/",cat:"Dynamic Programming",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Flipkart"],pattern:"Unbounded Knapsack",tip:"Same as 0/1 but use dp[i] not dp[i-1] when including item."},
  {id:"dp19",name:"Rod Cutting Problem",url:"https://www.geeksforgeeks.org/cutting-a-rod-dp-13/",cat:"Dynamic Programming",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"Unbounded Knapsack",tip:"Unbounded knapsack variant. price[i] = value of rod length i+1."},
  {id:"dp20",name:"Coin Change II (Count Ways)",url:"https://leetcode.com/problems/coin-change-ii/",cat:"Dynamic Programming",diff:"Medium",lists:["NeetCode150","Striver","GFG160"],companies:["Amazon","Google"],pattern:"Unbounded Knapsack",tip:"dp[j] += dp[j-coin]. Count combinations. Process each coin fully."},
  {id:"dp21",name:"Minimum Coin Change",url:"https://leetcode.com/problems/coin-change/",cat:"Dynamic Programming",diff:"Medium",lists:["Blind75","NeetCode150","Striver"],companies:["Amazon","Google","Meta"],pattern:"Unbounded Knapsack",tip:"dp[i] = 1 + min(dp[i-coin]) for each coin. Same as original Coin Change."},
  {id:"dp22",name:"Matrix Chain Multiplication",url:"https://www.geeksforgeeks.org/matrix-chain-multiplication-dp-8/",cat:"Dynamic Programming",diff:"Hard",lists:["Striver","GFG160"],companies:["Google","Amazon"],pattern:"Interval DP",tip:"Try all split points k in [i,j]. dp[i][j] = min cost. O(n³)."},
  {id:"dp23",name:"Egg Drop Problem",url:"https://leetcode.com/problems/super-egg-drop/",cat:"Dynamic Programming",diff:"Hard",lists:["Striver","GFG160"],companies:["Google","Amazon","Microsoft"],pattern:"DP+BS",tip:"BS on answer: t trials, k eggs → max floors coverable."},
  {id:"dp24",name:"Wildcard Matching",url:"https://leetcode.com/problems/wildcard-matching/",cat:"Dynamic Programming",diff:"Hard",lists:["Blind75","Striver"],companies:["Google","Amazon","Meta"],pattern:"2D DP",tip:"'*' matches empty or one-or-more. dp[i][j] with match/wildcard cases."},
  {id:"dp25",name:"Regular Expression Matching",url:"https://leetcode.com/problems/regular-expression-matching/",cat:"Dynamic Programming",diff:"Hard",lists:["Blind75","Striver"],companies:["Google","Meta","Amazon"],pattern:"2D DP",tip:"'*' matches zero or more of prev. Handle dp[i][j] carefully."},
  {id:"dp26",name:"Minimum Path Sum",url:"https://leetcode.com/problems/minimum-path-sum/",cat:"Dynamic Programming",diff:"Medium",lists:["Striver","GFG160","NeetCode150"],companies:["Amazon","Google"],pattern:"2D DP",tip:"dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])."},
  {id:"dp27",name:"Triangle DP",url:"https://leetcode.com/problems/triangle/",cat:"Dynamic Programming",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"2D DP",tip:"Bottom-up: dp[i][j] += min(dp[i+1][j], dp[i+1][j+1])."},
  {id:"dp28",name:"Distinct Subsequences",url:"https://leetcode.com/problems/distinct-subsequences/",cat:"Dynamic Programming",diff:"Hard",lists:["Blind75","Striver"],companies:["Google"],pattern:"2D DP",tip:"dp[i][j] = ways to form t[0:j] from s[0:i]."},
  {id:"dp29",name:"Print LCS",url:"https://www.geeksforgeeks.org/print-longest-common-subsequence/",cat:"Dynamic Programming",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Microsoft"],pattern:"2D DP",tip:"Build LCS table, then backtrack from dp[m][n] to reconstruct."},
  {id:"dp30",name:"Shortest Common Supersequence",url:"https://leetcode.com/problems/shortest-common-supersequence/",cat:"Dynamic Programming",diff:"Hard",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"2D DP",tip:"SCS length = m+n-LCS. Reconstruct by backtracking LCS table."},
  {id:"dp31",name:"Longest Bitonic Subsequence",url:"https://www.geeksforgeeks.org/longest-bitonic-subsequence-dp-15/",cat:"Dynamic Programming",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Flipkart"],pattern:"LIS",tip:"LIS from left + LDS from right - 1. Max of lis[i]+lds[i]-1."},
  {id:"dp32",name:"Number of LIS",url:"https://leetcode.com/problems/number-of-longest-increasing-subsequence/",cat:"Dynamic Programming",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"LIS",tip:"Track count alongside dp. When new max found, reset count. When equal, add."},
  // GREEDY EXTRA
  {id:"gr7",name:"Fractional Knapsack",url:"https://www.geeksforgeeks.org/fractional-knapsack-problem/",cat:"Greedy",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Flipkart"],pattern:"Greedy",tip:"Sort by value/weight ratio desc. Take full items then fraction of last."},
  {id:"gr8",name:"Job Sequencing Problem",url:"https://www.geeksforgeeks.org/job-sequencing-problem/",cat:"Greedy",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Flipkart"],pattern:"Greedy",tip:"Sort by profit desc. For each job, assign latest free slot <= deadline."},
  {id:"gr9",name:"Insert Intervals & Merge",url:"https://leetcode.com/problems/insert-interval/",cat:"Greedy",diff:"Medium",lists:["Blind75","NeetCode150"],companies:["Google","Meta"],pattern:"Intervals",tip:"3 phases: left no-overlap, merge all overlapping, right no-overlap."},
  {id:"gr10",name:"Lemonade Change",url:"https://leetcode.com/problems/lemonade-change/",cat:"Greedy",diff:"Easy",lists:["Striver","GFG160"],companies:["Amazon"],pattern:"Greedy",tip:"Track $5 and $10 bills. For $20 change, prefer $10+$5."},
  // HEAP EXTRA
  {id:"h7",name:"Kth Largest in Stream",url:"https://leetcode.com/problems/kth-largest-element-in-a-stream/",cat:"Heap",diff:"Easy",lists:["NeetCode150","Striver"],companies:["Amazon","Google"],pattern:"Min Heap",tip:"Min-heap size k. Top = kth largest. Push new, pop if size > k."},
  {id:"h8",name:"Last Stone Weight",url:"https://leetcode.com/problems/last-stone-weight/",cat:"Heap",diff:"Easy",lists:["NeetCode150"],companies:["Amazon"],pattern:"Max Heap",tip:"Max-heap. Pop two heaviest. If different, push remainder."},
  {id:"h9",name:"Twitter Design",url:"https://leetcode.com/problems/design-twitter/",cat:"Heap",diff:"Medium",lists:["NeetCode150"],companies:["Meta","Google"],pattern:"Heap+Design",tip:"Per-user tweet lists with timestamps. Merge K sorted for feed."},
  {id:"h10",name:"Median from Data Stream",url:"https://leetcode.com/problems/find-median-from-data-stream/",cat:"Heap",diff:"Hard",lists:["Blind75","NeetCode150","Striver"],companies:["Google","Meta","Amazon"],pattern:"Two Heaps",tip:"Max-heap lower half + min-heap upper half. Balance sizes after each insert."},
  // SLIDING WINDOW (separate category for more visibility)
  {id:"sw1",name:"Sliding Window Maximum",url:"https://leetcode.com/problems/sliding-window-maximum/",cat:"Sliding Window",diff:"Hard",lists:["NeetCode150","Striver","GFG160"],companies:["Google","Amazon"],pattern:"Monotonic Deque",tip:"Monotonic decreasing deque. Front = max. Pop front when out of window."},
  {id:"sw2",name:"Max Consecutive Ones III",url:"https://leetcode.com/problems/max-consecutive-ones-iii/",cat:"Sliding Window",diff:"Medium",lists:["Striver","GFG160","NeetCode150"],companies:["Amazon","Google"],pattern:"Sliding Window",tip:"Track zeros count. Shrink when zeros > k."},
  {id:"sw3",name:"Fruits Into Baskets",url:"https://leetcode.com/problems/fruit-into-baskets/",cat:"Sliding Window",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"Sliding Window",tip:"At most 2 distinct fruits. HashMap size <= 2."},
  {id:"sw4",name:"Number of Substrings with 3 Chars",url:"https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/",cat:"Sliding Window",diff:"Medium",lists:["Striver"],companies:["Amazon","Google"],pattern:"Sliding Window",tip:"Shrink until all 3 chars present. All extensions of current window also valid."},
  {id:"sw5",name:"Count Occurrences of Anagram",url:"https://www.geeksforgeeks.org/count-occurrences-of-anagrams/",cat:"Sliding Window",diff:"Easy",lists:["Striver","GFG160"],companies:["Amazon"],pattern:"Sliding Window",tip:"Fixed window = len(pat). Compare frequency arrays."},
  {id:"sw6",name:"Longest Subarray with Sum K",url:"https://www.geeksforgeeks.org/longest-sub-array-sum-k/",cat:"Sliding Window",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Flipkart"],pattern:"Sliding Window+HashMap",tip:"HashMap: first occurrence of prefix sum. Max length = i - map[sum-k]."},
  // TWO POINTERS (separate for clarity)
  {id:"tp1",name:"Valid Palindrome",url:"https://leetcode.com/problems/valid-palindrome/",cat:"Two Pointers",diff:"Easy",lists:["Blind75","NeetCode150"],companies:["Amazon","Meta","Microsoft"],pattern:"Two Pointers",tip:"Two pointers from both ends. Skip non-alphanumeric chars."},
  {id:"tp2",name:"Two Sum II (Sorted Array)",url:"https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",cat:"Two Pointers",diff:"Medium",lists:["Blind75","NeetCode150"],companies:["Amazon","Google"],pattern:"Two Pointers",tip:"Left and right. Move left up if sum < target, right down if sum > target."},
  {id:"tp3",name:"Remove Duplicates from Sorted Array",url:"https://leetcode.com/problems/remove-duplicates-from-sorted-array/",cat:"Two Pointers",diff:"Easy",lists:["Striver","GFG160","NeetCode150"],companies:["Amazon","Microsoft"],pattern:"Two Pointers",tip:"Slow pointer for unique position. Fast scans ahead."},
  {id:"tp4",name:"Move Zeroes",url:"https://leetcode.com/problems/move-zeroes/",cat:"Two Pointers",diff:"Easy",lists:["Striver","GFG160","NeetCode150"],companies:["Amazon","Meta"],pattern:"Two Pointers",tip:"Slow for next non-zero position. Swap with fast on non-zero."},
  {id:"tp5",name:"Boats to Save People",url:"https://leetcode.com/problems/boats-to-save-people/",cat:"Two Pointers",diff:"Medium",lists:["Striver","GFG160"],companies:["Amazon","Google"],pattern:"Two Pointers",tip:"Sort. Greedy: pair heaviest with lightest if sum <= limit."},
  {id:"tp6",name:"Remove Element",url:"https://leetcode.com/problems/remove-element/",cat:"Two Pointers",diff:"Easy",lists:["Striver","GFG160"],companies:["Amazon"],pattern:"Two Pointers",tip:"Two pointers. Overwrite target values with non-target values."},
];

const CATS = [...new Set(PROBLEMS.map(p=>p.cat))];
const LISTS = ["NeetCode150","Blind75","Striver","GFG160"];
const DIFFS = ["Easy","Medium","Hard"];
const STATUS_OPTIONS = ["Todo","Solving","Done","Revisit"];

const CAT_COLOR = {
  "Arrays":"#00E5FF","Strings":"#FF6B35","Binary Search":"#A855F7",
  "Stack":"#F59E0B","Linked List":"#8B5CF6","Trees":"#10B981",
  "Graphs":"#FBBF24","Dynamic Programming":"#EF4444","Greedy":"#06B6D4",
  "Backtracking":"#EC4899","Heap":"#4F9EF8","Trie":"#14B8A6",
  "Sliding Window":"#00E5FF","Two Pointers":"#FF6B35"
};
const CAT_ICON = {
  "Arrays":"⚡","Strings":"📝","Binary Search":"🔍","Stack":"📚",
  "Linked List":"🔗","Trees":"🌲","Graphs":"◎","Dynamic Programming":"∑",
  "Greedy":"★","Backtracking":"↩","Heap":"▲","Trie":"🌐",
  "Sliding Window":"⟷","Two Pointers":"↔"
};
const DIFF_COLOR = {Easy:"#10B981",Medium:"#F59E0B",Hard:"#EF4444"};
const STATUS_COLOR = {Todo:"#444466",Solving:"#F59E0B",Done:"#10B981",Revisit:"#A855F7"};
const STATUS_ICON = {Todo:"○",Solving:"◑",Done:"●",Revisit:"★"};
const LIST_COLOR = {NeetCode150:"#00E5FF",Blind75:"#A855F7",Striver:"#FF6B35",GFG160:"#10B981"};

// ─── WEEKLY SCHEDULE ───────────────────────────────────────────────────────
const SCHEDULE = [
  {w:1,theme:"Arrays + Sliding Window",color:"#00E5FF",pids:["a5","a7","a8","a9","a13","a10","a11","a12","a4","a15","a17","a18","a1","a2","a3"]},
  {w:2,theme:"Linked List + Stack",color:"#FF6B35",pids:["ll1","ll2","ll3","ll7","ll5","ll6","ll8","ll9","st1","st2","st6","st4","st5","st7","st3"]},
  {w:3,theme:"Binary Search + Heap",color:"#A855F7",pids:["bs1","a19","a20","bs4","bs5","bs2","bs3","bs7","bs8","bs9","bs6","h1","h2","h5","h4","h3","h6"]},
  {w:4,theme:"Trees — DFS Deep Dive",color:"#10B981",pids:["t1","t2","t4","t3","t5","t10","t8","t9","t6","t7","t12","t11","t13"]},
  {w:5,theme:"Graphs",color:"#F59E0B",pids:["g1","g2","g3","g8","g4","g5","g11","g6","g10","g9","g13","g7","g12"]},
  {w:6,theme:"Dynamic Programming",color:"#EF4444",pids:["dp1","dp2","dp3","dp11","dp12","dp13","dp4","dp8","dp9","dp5","dp6","dp7","dp10","dp15","dp16","dp14"]},
  {w:7,theme:"Greedy + Backtracking + Trie",color:"#06B6D4",pids:["gr1","gr2","gr3","gr5","gr6","gr4","bt1","bt2","bt3","bt4","bt5","bt6","bt7","bt8","tr1","tr2","tr3"]},
  {w:8,theme:"Mock Interviews",color:"#8B5CF6",pids:["a9","bs6","t10","g11","dp7","dp14","bt6","h3"]},
];

// ─── PATTERNS ──────────────────────────────────────────────────────────────
const PATTERNS = [
  {name:"Sliding Window",color:"#00E5FF",when:"Contiguous subarray/substring + constraint",signals:["'longest substring'","'minimum window'","'at most K distinct'"],tip:"Fix right pointer. Shrink left when constraint violated. Use have/need counter for complex cases.",pids:["s3","s4","s9","s10","a5"]},
  {name:"Two Pointers",color:"#FF6B35",when:"Sorted array + pair/triplet problems",signals:["'sorted array'","'pair with sum'","'3Sum'","'remove duplicates'"],tip:"Start from both ends. Move less-optimal pointer. Sort first for triplet problems.",pids:["a7","a8","a9","a15","ll7"]},
  {name:"Binary Search",color:"#A855F7",when:"Sorted space OR monotonic predicate",signals:["'sorted'","'minimize the maximum'","'kth smallest'"],tip:"'Minimize the maximum' → ALWAYS binary search on answer. Define feasibility function.",pids:["bs2","bs6","bs3","bs7","a20"]},
  {name:"DFS on Trees",color:"#10B981",when:"Tree path problems, subtree checks, construction",signals:["'path sum'","'diameter'","'LCA'","'serialize'"],tip:"Return value carries subtree info UPWARD. Global var for cross-subtree answers.",pids:["t5","t10","t11","t12","t3"]},
  {name:"BFS / Graph",color:"#F59E0B",when:"Shortest path (unweighted), level order, grid",signals:["'shortest path'","'minimum steps'","'level by level'"],tip:"Mark visited BEFORE enqueuing! Multi-source BFS: add all sources simultaneously.",pids:["g7","g8","g4","g3","t6"]},
  {name:"Dynamic Programming",color:"#EF4444",when:"Overlapping subproblems + optimal substructure",signals:["'minimum cost'","'number of ways'","'maximum profit'"],tip:"Step 1: define state. Step 2: recurrence. Step 3: base cases. Step 4: optimize space.",pids:["dp7","dp8","dp14","dp6","dp5"]},
  {name:"Backtracking",color:"#EC4899",when:"All subsets/permutations/combinations with pruning",signals:["'all combinations'","'generate all'","'find all paths'"],tip:"Template: choose → recurse → unchoose. PRUNE early. Sort for duplicate handling.",pids:["bt6","bt5","bt7","bt1","bt2"]},
  {name:"Greedy",color:"#8B5CF6",when:"Locally optimal = globally optimal",signals:["'minimum number of'","'interval scheduling'","'jump game'"],tip:"Prove with exchange argument: swapping adjacent choices doesn't improve solution.",pids:["gr1","gr4","dp11","dp12","gr2"]},
  {name:"Monotonic Stack",color:"#EC4899",when:"Next/previous greater/smaller element",signals:["'next greater'","'daily temperatures'","'histogram'"],tip:"Decreasing stack → next greater. Increasing → next smaller. Process on POP.",pids:["st2","st3","st5","st7","st4"]},
  {name:"Union Find",color:"#14B8A6",when:"Dynamic connectivity, grouping, cycle detection",signals:["'connected components'","'same group'","'redundant edge'"],tip:"Always implement with path compression + union by rank for near O(1).",pids:["g6","g10","g4","g5","g11"]},
];

// ─── TIPS ──────────────────────────────────────────────────────────────────
const TIPS = [
  {cat:"Pattern Recognition",icon:"🔍",color:"#00E5FF",items:[
    "'Sorted array + target' → Binary Search or Two Pointers",
    "'K largest/smallest' → Heap of size K",
    "'All combinations/permutations' → Backtracking",
    "'Shortest path (unweighted)' → BFS",
    "'Shortest path (weighted)' → Dijkstra",
    "'Overlapping subproblems' → DP",
    "'Contiguous subarray + constraint' → Sliding Window",
    "'Next greater/smaller element' → Monotonic Stack",
    "'Trees: global max involving subtrees' → Post-order DFS",
    "'Connectivity in undirected graph' → Union-Find",
    "'Minimize maximum / Maximize minimum' → BS on Answer",
  ]},
  {cat:"Interview Communication",icon:"🎙️",color:"#10B981",items:[
    "Always clarify: input size, edge cases, duplicates, negatives, sorted?",
    "State brute force FIRST, then optimize — shows thinking process",
    "Talk through example out loud BEFORE coding",
    "Mention time/space complexity BEFORE they ask",
    "If stuck: try smaller example, draw it, think about data structures",
    "'Can I use extra space?' opens up hash map solutions",
    "Always handle null/empty input edge cases",
    "Narrate while coding: 'I'm using a hash map here because...'",
  ]},
  {cat:"Common Mistakes",icon:"⚠️",color:"#EF4444",items:[
    "Integer overflow: use long in Java, be careful with multiplications",
    "Off-by-one in binary search: always verify exit condition with example",
    "Forgetting to mark visited in BFS — causes infinite loops!",
    "Modifying array while iterating — use separate result array",
    "DP: wrong base cases or initialization leads to wrong answer",
    "Backtracking: MUST undo changes (unmark visited, pop from path)",
    "Union-Find without path compression → O(n) instead of O(1)",
    "Topo sort on undirected graphs — only works on DAGs!",
  ]},
  {cat:"Optimization Tricks",icon:"🚀",color:"#A855F7",items:[
    "2D DP space: rolling array reduces O(n²) → O(n)",
    "Avoid repeated substring slicing: use indices instead",
    "Bidirectional BFS for shortest path: sqrt faster",
    "Early termination in backtracking saves huge constant factor",
    "Precompute prefix sums for range sum queries: O(1) per query",
    "Bit manipulation: n & (n-1) removes lowest set bit",
    "For 'find all' → DFS usually; for 'shortest' → BFS",
    "HashSet for O(1) lookup at cost of O(n) space",
  ]},
];

// ─── MAIN APP ───────────────────────────────────────────────────────────────
export default function AnshDSAPrep() {
  const [solved, setSolved] = useState(() => {
    try { return JSON.parse(localStorage.getItem("ansh_solved") || "{}"); } catch { return {}; }
  });
  const [status, setStatus] = useState(() => {
    try { return JSON.parse(localStorage.getItem("ansh_status") || "{}"); } catch { return {}; }
  });
  const [notes, setNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem("ansh_notes") || "{}"); } catch { return {}; }
  });
  const [activeTab, setActiveTab] = useState("dashboard");
  const [filterList, setFilterList] = useState("All");
  const [filterDiff, setFilterDiff] = useState("All");
  const [filterCat, setFilterCat] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [noteTarget, setNoteTarget] = useState(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [expandedPattern, setExpandedPattern] = useState(null);
  const [expandedTip, setExpandedTip] = useState(null);
  const [expandedWeek, setExpandedWeek] = useState(0);
  const [streak, setStreak] = useState(() => {
    try { return JSON.parse(localStorage.getItem("ansh_streak") || '{"count":0,"last":""}'); } catch { return {count:0,last:""}; }
  });
  const [lcUser, setLcUser] = useState(() => localStorage.getItem("ansh_lcuser") || "");
  const [lcDraft, setLcDraft] = useState("");
  const [showLcEdit, setShowLcEdit] = useState(false);

  const save = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} };

  const toggleSolve = (id) => {
    const newSolved = { ...solved, [id]: !solved[id] };
    const newStatus = { ...status };
    if (newSolved[id]) {
      newStatus[id] = "Done";
      const today = new Date().toDateString();
      const newStreak = streak.last === today ? streak : { count: streak.last === new Date(Date.now()-86400000).toDateString() ? streak.count+1 : 1, last: today };
      setStreak(newStreak); save("ansh_streak", newStreak);
    } else {
      newStatus[id] = "Todo";
    }
    setSolved(newSolved); save("ansh_solved", newSolved);
    setStatus(newStatus); save("ansh_status", newStatus);
  };

  const setStatusFor = (id, s) => {
    const ns = { ...status, [id]: s };
    if (s === "Done") {
      const ns2 = { ...solved, [id]: true };
      setSolved(ns2); save("ansh_solved", ns2);
    }
    setStatus(ns); save("ansh_status", ns);
  };

  const saveNote = () => {
    const n = { ...notes, [noteTarget]: noteDraft };
    setNotes(n); save("ansh_notes", n); setNoteTarget(null);
  };

  const totalDone = PROBLEMS.filter(p => solved[p.id]).length;
  const totalProbs = PROBLEMS.length;
  const pct = Math.round(totalDone / totalProbs * 100);

  const catStats = useMemo(() => CATS.map(cat => {
    const probs = PROBLEMS.filter(p => p.cat === cat);
    const done = probs.filter(p => solved[p.id]).length;
    return { cat, total: probs.length, done, pct: Math.round(done/probs.length*100) };
  }), [solved]);

  const filteredProblems = useMemo(() => PROBLEMS.filter(p => {
    if (filterList !== "All" && !p.lists.includes(filterList)) return false;
    if (filterDiff !== "All" && p.diff !== filterDiff) return false;
    if (filterCat !== "All" && p.cat !== filterCat) return false;
    if (filterStatus !== "All") {
      const s = status[p.id] || "Todo";
      if (s !== filterStatus) return false;
    }
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.pattern.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [filterList, filterDiff, filterCat, filterStatus, search, status]);

  const S = styles;

  return (
    <div style={S.root}>
      {/* Scanline overlay */}
      <div style={S.scanlines} />

      {/* SIDEBAR */}
      <div style={S.sidebar}>
        <div style={S.sideTop}>
          <div style={S.logo}>⚡</div>
          <div style={S.logoName}>ANSH</div>
          <div style={S.logoSub}>DSA WARRIOR</div>
          {lcUser ? (
            <a href={`https://leetcode.com/u/${lcUser}/`} target="_blank" rel="noreferrer" style={S.lcBadge}>
              <span style={{fontSize:10}}>🔗</span> {lcUser}
            </a>
          ) : (
            <button onClick={() => { setShowLcEdit(true); setActiveTab("dashboard"); }} style={S.lcBadgeEmpty}>
              + Add LC Profile
            </button>
          )}
        </div>

        {/* Overall progress */}
        <div style={S.sideProgress}>
          <div style={S.sideProgLabel}>
            <span style={{color:"#aaa",fontSize:10}}>OVERALL</span>
            <span style={{color:"#00E5FF",fontWeight:700}}>{totalDone}/{totalProbs}</span>
          </div>
          <div style={S.progressBar}>
            <div style={{...S.progressFill, width:`${pct}%`, background:"linear-gradient(90deg,#00E5FF,#8B5CF6)"}} />
          </div>
          <div style={{textAlign:"center",color:"#00E5FF",fontSize:12,fontWeight:700,marginTop:4}}>{pct}%</div>
        </div>

        {/* Streak */}
        <div style={S.streakBox}>
          <span style={{fontSize:20}}>🔥</span>
          <div>
            <div style={{fontSize:18,fontWeight:900,color:"#F59E0B"}}>{streak.count}</div>
            <div style={{fontSize:9,color:"#666",letterSpacing:1}}>DAY STREAK</div>
          </div>
        </div>

        <nav style={S.nav}>
          {[
            ["dashboard","⊞","Dashboard"],
            ["tracker","◉","Pattern Tracker"],
            ["problems","≡","Problem Bank"],
            ["schedule","◷","Schedule"],
            ["patterns","◈","Patterns"],
            ["tips","◆","Tips & Tricks"],
          ].map(([tab,icon,label]) => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              ...S.navBtn, ...(activeTab===tab ? S.navBtnActive : {})
            }}>
              <span style={{fontSize:14,minWidth:18}}>{icon}</span>
              <span>{label}</span>
              {activeTab===tab && <div style={S.navIndicator}/>}
            </button>
          ))}
        </nav>

        <div style={S.sideFooter}>
          <div style={{fontSize:9,color:"#333",letterSpacing:1}}>PLACEMENT 2025</div>
          <div style={{fontSize:9,color:"#333"}}>NeetCode150 · Blind75 · Striver · GFG160</div>
        </div>
      </div>

      {/* MAIN */}
      <div style={S.main}>
        {/* ── DASHBOARD ── */}
        {activeTab === "dashboard" && (
          <div style={S.page}>
            {/* Hero */}
            <div style={S.hero}>
              <div style={S.heroGlow}/>
              <div style={S.heroContent}>
                <div style={S.heroTag}>PLACEMENT PREP 2025</div>
                <h1 style={S.heroTitle}>
                  <span style={{color:"#FFD700"}}>ANSH</span>
                  <span style={{color:"#00E5FF"}}>'s DSA</span>
                  <br/>
                  <span style={{color:"#8B5CF6"}}>COMMAND CENTER</span>
                </h1>
                <p style={S.heroSub}>"Code it. Debug it. Ship it. Get the offer."</p>
                {showLcEdit ? (
                  <div style={{display:"flex",gap:8,marginTop:12,alignItems:"center"}}>
                    <input value={lcDraft} onChange={e=>setLcDraft(e.target.value)}
                      placeholder="Your LeetCode username..."
                      style={S.lcInput} onKeyDown={e=>{ if(e.key==="Enter"){setLcUser(lcDraft);localStorage.setItem("ansh_lcuser",lcDraft);setShowLcEdit(false);}}}/>
                    <button onClick={()=>{setLcUser(lcDraft);localStorage.setItem("ansh_lcuser",lcDraft);setShowLcEdit(false);}} style={S.lcSaveBtn}>Save</button>
                  </div>
                ) : (
                  <button onClick={()=>{setShowLcEdit(true);setLcDraft(lcUser);}} style={S.lcEditBtn}>
                    {lcUser ? `🔗 leetcode.com/u/${lcUser}` : "⚡ Add your LeetCode username"}
                  </button>
                )}
              </div>
            </div>

            {/* Stats grid */}
            <div style={S.statsGrid}>
              {[
                {label:"Problems Solved",val:totalDone,sub:`of ${totalProbs} total`,color:"#00E5FF",icon:"✓"},
                {label:"Completion",val:`${pct}%`,sub:"overall progress",color:"#8B5CF6",icon:"◎"},
                {label:"Day Streak",val:streak.count,sub:"keep grinding!",color:"#F59E0B",icon:"🔥"},
                {label:"Solving Now",val:Object.values(status).filter(s=>s==="Solving").length,sub:"in progress",color:"#EC4899",icon:"◑"},
                {label:"To Revisit",val:Object.values(status).filter(s=>s==="Revisit").length,sub:"marked for review",color:"#A855F7",icon:"★"},
                {label:"Remaining",val:totalProbs-totalDone,sub:"left to conquer",color:"#EF4444",icon:"○"},
              ].map((s,i) => (
                <div key={i} style={{...S.statCard, borderColor:s.color+"44"}}>
                  <div style={{fontSize:22,color:s.color,fontWeight:900,marginBottom:2}}>{s.icon} {s.val}</div>
                  <div style={{fontSize:11,color:"#ccc",fontWeight:700}}>{s.label}</div>
                  <div style={{fontSize:9,color:"#555",marginTop:2}}>{s.sub}</div>
                  <div style={{position:"absolute",bottom:0,left:0,right:0,height:2,background:s.color,opacity:0.4,borderRadius:"0 0 10px 10px"}}/>
                </div>
              ))}
            </div>

            {/* Category progress */}
            <div style={S.sectionTitle}>
              <span style={{color:"#00E5FF"}}>◈</span> PROGRESS BY CATEGORY
            </div>
            <div style={S.catGrid}>
              {catStats.map(({cat,total,done,pct:p}) => (
                <div key={cat} onClick={()=>{setFilterCat(cat);setActiveTab("problems");}} style={S.catCard}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                    <span style={{fontSize:16}}>{CAT_ICON[cat]}</span>
                    <span style={{fontSize:18,fontWeight:900,color:CAT_COLOR[cat]}}>{p}%</span>
                  </div>
                  <div style={{fontSize:11,color:"#ccc",fontWeight:700,marginBottom:6}}>{cat}</div>
                  <div style={{height:4,background:"#1a1a35",borderRadius:99,overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${p}%`,background:CAT_COLOR[cat],borderRadius:99,transition:"width 0.5s"}}/>
                  </div>
                  <div style={{fontSize:9,color:"#555",marginTop:4}}>{done} / {total}</div>
                </div>
              ))}
            </div>

            {/* Recent activity */}
            <div style={S.sectionTitle}><span style={{color:"#10B981"}}>◉</span> RECENTLY SOLVED</div>
            <div style={S.recentList}>
              {PROBLEMS.filter(p=>solved[p.id]).slice(-8).reverse().map(p=>(
                <div key={p.id} style={S.recentItem}>
                  <span style={{color:"#10B981",fontSize:12}}>✓</span>
                  <span style={{color:"#ccc",fontSize:12,flex:1}}>{p.name}</span>
                  <span style={{fontSize:9,color:DIFF_COLOR[p.diff],background:DIFF_COLOR[p.diff]+"22",padding:"2px 8px",borderRadius:4}}>{p.diff}</span>
                  <span style={{fontSize:9,color:"#555"}}>{p.cat}</span>
                </div>
              ))}
              {PROBLEMS.filter(p=>solved[p.id]).length === 0 && (
                <div style={{color:"#444",fontSize:12,padding:"20px",textAlign:"center"}}>
                  No problems solved yet. Start grinding! 💪
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── PATTERN TRACKER ── */}
        {activeTab === "tracker" && (
          <div style={S.page}>
            <div style={S.pageHeader}>
              <h2 style={S.pageTitle}><span style={{color:"#FFD700"}}>⚡</span> PATTERN TRACKER</h2>
              <div style={{color:"#555",fontSize:11}}>Tick problems as you solve them • Progress updates live</div>
            </div>

            {/* Master bar */}
            <div style={S.masterBar}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                <div style={{fontSize:13,color:"#aaa",letterSpacing:1}}>TOTAL MASTERY</div>
                <div style={{fontSize:22,fontWeight:900,color:"#FFD700"}}>{totalDone} <span style={{color:"#555",fontSize:14}}>/ {totalProbs}</span></div>
              </div>
              <div style={{height:8,background:"#0a0a1a",borderRadius:99,overflow:"hidden",border:"1px solid #1a1a35"}}>
                <div style={{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,#00E5FF,#8B5CF6,#FFD700)",borderRadius:99,transition:"width 0.6s",boxShadow:"0 0 12px #00E5FF88"}}/>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",marginTop:8}}>
                <div style={{fontSize:11,color:"#00E5FF"}}>{pct}% complete</div>
                <div style={{fontSize:11,color:pct===100?"#FFD700":pct>=80?"#10B981":pct>=50?"#F59E0B":"#555"}}>
                  {pct===100?"🏆 LEGEND MODE!":pct>=80?"🔥 Almost there!":pct>=50?"💪 More than halfway!":"Keep grinding!"}
                </div>
              </div>
            </div>

            {/* Per-category */}
            {CATS.map(cat => {
              const probs = PROBLEMS.filter(p=>p.cat===cat);
              const done = probs.filter(p=>solved[p.id]).length;
              const p = Math.round(done/probs.length*100);
              const clr = CAT_COLOR[cat];
              return (
                <div key={cat} style={S.patternSection}>
                  <div style={{...S.patternHeader, borderColor:clr+"55"}}>
                    <div style={{display:"flex",alignItems:"center",gap:12}}>
                      <span style={{fontSize:20}}>{CAT_ICON[cat]}</span>
                      <div>
                        <div style={{fontSize:14,fontWeight:800,color:clr}}>{cat.toUpperCase()}</div>
                        <div style={{fontSize:10,color:"#555"}}>{done}/{probs.length} solved</div>
                      </div>
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:12}}>
                      <div style={{width:120,height:6,background:"#0a0a1a",borderRadius:99,overflow:"hidden"}}>
                        <div style={{height:"100%",width:`${p}%`,background:clr,borderRadius:99,transition:"width 0.4s"}}/>
                      </div>
                      <div style={{fontSize:16,fontWeight:900,color:clr,minWidth:40}}>{p}%</div>
                      <div style={{fontSize:12,color:p===100?"#FFD700":p>=70?"#10B981":"#555"}}>
                        {p===100?"🏆":p>=70?"🔥":""}
                      </div>
                    </div>
                  </div>
                  <div style={S.trackerGrid}>
                    {probs.map(prob => {
                      const isDone = solved[prob.id];
                      const s = status[prob.id] || "Todo";
                      return (
                        <div key={prob.id} style={{...S.trackerCard, borderColor: isDone ? clr+"55" : "#1a1a35", background: isDone ? clr+"08" : "#0c0c1e"}}>
                          <div style={{display:"flex",alignItems:"flex-start",gap:8}}>
                            <div onClick={()=>toggleSolve(prob.id)} style={{...S.checkbox, borderColor: isDone?clr:"#333", background: isDone?clr:"transparent", cursor:"pointer", flexShrink:0, marginTop:2}}>
                              {isDone && <span style={{color:"#000",fontSize:9,fontWeight:900}}>✓</span>}
                            </div>
                            <div style={{flex:1,minWidth:0}}>
                              <a href={prob.url} target="_blank" rel="noreferrer" style={{fontSize:11,color:isDone?"#666":clr,fontWeight:700,textDecoration:isDone?"line-through":"none",display:"block",lineHeight:1.3}}>
                                {prob.name}
                              </a>
                              <div style={{display:"flex",gap:4,marginTop:4,flexWrap:"wrap"}}>
                                <span style={{fontSize:8,padding:"1px 6px",borderRadius:3,background:DIFF_COLOR[prob.diff]+"22",color:DIFF_COLOR[prob.diff]}}>{prob.diff}</span>
                                <span style={{fontSize:8,padding:"1px 6px",borderRadius:3,background:"#1a1a35",color:"#666"}}>{prob.pattern}</span>
                              </div>
                            </div>
                            <select value={s} onChange={e=>setStatusFor(prob.id,e.target.value)} style={{...S.statusSelect, borderColor:STATUS_COLOR[s]+"66", color:STATUS_COLOR[s], background:"#0a0a1a"}}>
                              {STATUS_OPTIONS.map(o=><option key={o} value={o}>{STATUS_ICON[o]} {o}</option>)}
                            </select>
                          </div>
                          {notes[prob.id] && <div style={S.notePreview}>📝 {notes[prob.id].slice(0,60)}{notes[prob.id].length>60?"...":""}</div>}
                          <div style={{display:"flex",gap:6,marginTop:6}}>
                            <button onClick={()=>{setNoteTarget(prob.id);setNoteDraft(notes[prob.id]||"");}} style={S.noteBtn}>📝</button>
                            <a href={prob.url} target="_blank" rel="noreferrer" style={S.solveLink}>Solve →</a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── PROBLEM BANK ── */}
        {activeTab === "problems" && (
          <div style={S.page}>
            <div style={S.pageHeader}>
              <h2 style={S.pageTitle}><span style={{color:"#A855F7"}}>≡</span> PROBLEM BANK</h2>
              <div style={{color:"#555",fontSize:11}}>{filteredProblems.length} problems shown • {PROBLEMS.filter(p=>solved[p.id]).length} solved</div>
            </div>

            {/* Filters */}
            <div style={S.filterRow}>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search problems or patterns..." style={S.searchInput}/>
              <div style={S.filterGroup}>
                {["All",...LISTS].map(l=>(
                  <button key={l} onClick={()=>setFilterList(l)} style={{...S.filterBtn, ...(filterList===l?{background:LIST_COLOR[l]||"#00E5FF",color:"#000"}:{})}}>
                    {l}
                  </button>
                ))}
              </div>
              <div style={S.filterGroup}>
                {["All",...DIFFS].map(d=>(
                  <button key={d} onClick={()=>setFilterDiff(d)} style={{...S.filterBtn, ...(filterDiff===d?{background:DIFF_COLOR[d]||"#00E5FF",color:"#000"}:{})}}>
                    {d}
                  </button>
                ))}
              </div>
              <div style={S.filterGroup}>
                {["All",...STATUS_OPTIONS].map(s=>(
                  <button key={s} onClick={()=>setFilterStatus(s)} style={{...S.filterBtn, ...(filterStatus===s?{background:STATUS_COLOR[s]||"#00E5FF",color:"#000"}:{})}}>
                    {s}
                  </button>
                ))}
              </div>
              <div style={S.filterGroup}>
                {["All",...CATS].map(c=>(
                  <button key={c} onClick={()=>setFilterCat(c)} style={{...S.filterBtn, ...(filterCat===c?{background:CAT_COLOR[c]||"#00E5FF",color:"#000"}:{})}}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Problem list */}
            <div style={S.problemList}>
              {filteredProblems.map((prob,i)=>{
                const isDone = solved[prob.id];
                const s = status[prob.id]||"Todo";
                const clr = CAT_COLOR[prob.cat];
                return (
                  <div key={prob.id} style={{...S.problemRow, background: isDone?"#0a1a0e":"#0b0b1e", borderColor: isDone?"#10B98133":"#1a1a35", animationDelay:`${i*0.02}s`}}>
                    <div onClick={()=>toggleSolve(prob.id)} style={{...S.checkbox, borderColor:isDone?"#10B981":"#333", background:isDone?"#10B981":"transparent", cursor:"pointer", flexShrink:0}}>
                      {isDone && <span style={{color:"#000",fontSize:9,fontWeight:900}}>✓</span>}
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
                        <a href={prob.url} target="_blank" rel="noreferrer" style={{fontSize:13,color:isDone?"#555":clr,fontWeight:700,textDecoration:isDone?"line-through":"none"}}>
                          {prob.name}
                        </a>
                        <span style={{fontSize:9,padding:"2px 7px",borderRadius:4,background:DIFF_COLOR[prob.diff]+"22",color:DIFF_COLOR[prob.diff],fontWeight:700}}>{prob.diff}</span>
                        <span style={{fontSize:9,padding:"2px 7px",borderRadius:4,background:"#1a1a35",color:"#888"}}>{prob.pattern}</span>
                        <span style={{fontSize:9,padding:"2px 7px",borderRadius:4,background:clr+"15",color:clr}}>{prob.cat}</span>
                      </div>
                      <div style={{display:"flex",gap:6,marginTop:5,flexWrap:"wrap"}}>
                        {prob.lists.map(l=><span key={l} style={{fontSize:8,padding:"1px 7px",borderRadius:3,background:LIST_COLOR[l]+"22",color:LIST_COLOR[l]}}>{l}</span>)}
                        {prob.companies.slice(0,3).map(c=><span key={c} style={{fontSize:8,padding:"1px 7px",borderRadius:3,background:"#F59E0B15",color:"#F59E0B"}}>{c}</span>)}
                      </div>
                      <div style={{fontSize:10,color:"#555",marginTop:4,lineHeight:1.4}}>💡 {prob.tip}</div>
                      {notes[prob.id]&&<div style={S.notePreview}>📝 {notes[prob.id]}</div>}
                    </div>
                    <div style={{display:"flex",flexDirection:"column",gap:6,alignItems:"flex-end"}}>
                      <select value={s} onChange={e=>setStatusFor(prob.id,e.target.value)} style={{...S.statusSelect, borderColor:STATUS_COLOR[s]+"66", color:STATUS_COLOR[s]}}>
                        {STATUS_OPTIONS.map(o=><option key={o} value={o}>{STATUS_ICON[o]} {o}</option>)}
                      </select>
                      <button onClick={()=>{setNoteTarget(prob.id);setNoteDraft(notes[prob.id]||"");}} style={S.noteBtn}>📝 Note</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── SCHEDULE ── */}
        {activeTab === "schedule" && (
          <div style={S.page}>
            <div style={S.pageHeader}>
              <h2 style={S.pageTitle}><span style={{color:"#10B981"}}>◷</span> 8-WEEK SCHEDULE</h2>
              <div style={{color:"#555",fontSize:11}}>Day-by-day plan · Click a week to expand</div>
            </div>
            {SCHEDULE.map((week,wi)=>{
              const weekProbs = week.pids.map(id=>PROBLEMS.find(p=>p.id===id)).filter(Boolean);
              const weekDone = weekProbs.filter(p=>solved[p.id]).length;
              const wp = Math.round(weekDone/weekProbs.length*100);
              const isOpen = expandedWeek===wi;
              return (
                <div key={wi} style={{...S.weekCard, borderColor:isOpen?week.color+"66":"#1a1a35"}}>
                  <div onClick={()=>setExpandedWeek(isOpen?-1:wi)} style={{...S.weekHeader,cursor:"pointer"}}>
                    <div style={{display:"flex",alignItems:"center",gap:14}}>
                      <div style={{width:44,height:44,borderRadius:10,background:week.color+"22",border:`1px solid ${week.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:900,color:week.color,flexShrink:0}}>
                        W{week.w}
                      </div>
                      <div>
                        <div style={{fontSize:14,fontWeight:800,color:"#eee"}}>{week.theme}</div>
                        <div style={{fontSize:10,color:"#555",marginTop:3}}>{weekProbs.length} problems</div>
                      </div>
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:14}}>
                      <div style={{textAlign:"right"}}>
                        <div style={{fontSize:10,color:"#555",marginBottom:4}}>{weekDone}/{weekProbs.length}</div>
                        <div style={{width:100,height:4,background:"#0a0a1a",borderRadius:99,overflow:"hidden"}}>
                          <div style={{height:"100%",width:`${wp}%`,background:week.color,borderRadius:99,transition:"width 0.4s"}}/>
                        </div>
                      </div>
                      <div style={{fontSize:11,color:week.color,fontWeight:700,minWidth:35}}>{wp}%</div>
                      <div style={{fontSize:16,color:"#555",transform:isOpen?"rotate(90deg)":"none",transition:"transform 0.2s"}}>›</div>
                    </div>
                  </div>
                  {isOpen && (
                    <div style={S.weekProblems}>
                      {weekProbs.map((prob,pi)=>{
                        const isDone = solved[prob.id];
                        return (
                          <div key={prob.id} style={{...S.weekProbRow, background:isDone?"#0a1a0e":"#0b0b1e", borderColor:isDone?week.color+"33":"#1a1a35"}}>
                            <div onClick={()=>toggleSolve(prob.id)} style={{...S.checkbox, borderColor:isDone?week.color:"#333", background:isDone?week.color:"transparent", cursor:"pointer", flexShrink:0}}>
                              {isDone&&<span style={{color:"#000",fontSize:9,fontWeight:900}}>✓</span>}
                            </div>
                            <a href={prob.url} target="_blank" rel="noreferrer" style={{fontSize:12,color:isDone?"#555":week.color,fontWeight:600,textDecoration:isDone?"line-through":"none",flex:1}}>
                              {prob.name}
                            </a>
                            <div style={{display:"flex",gap:6,alignItems:"center"}}>
                              <span style={{fontSize:9,padding:"2px 7px",borderRadius:4,background:DIFF_COLOR[prob.diff]+"22",color:DIFF_COLOR[prob.diff]}}>{prob.diff}</span>
                              <span style={{fontSize:9,color:"#444"}}>{prob.cat}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ── PATTERNS GUIDE ── */}
        {activeTab === "patterns" && (
          <div style={S.page}>
            <div style={S.pageHeader}>
              <h2 style={S.pageTitle}><span style={{color:"#EC4899"}}>◈</span> PATTERNS GUIDE</h2>
              <div style={{color:"#555",fontSize:11}}>Master these 10 patterns → crack 90%+ of interviews</div>
            </div>
            <div style={S.patternsGrid}>
              {PATTERNS.map((pat,pi)=>{
                const isOpen = expandedPattern===pi;
                const patProbs = pat.pids.map(id=>PROBLEMS.find(p=>p.id===id)).filter(Boolean);
                const patDone = patProbs.filter(p=>solved[p.id]).length;
                return (
                  <div key={pi} style={{...S.patternCard, borderTop:`3px solid ${pat.color}`, borderColor:isOpen?pat.color+"55":"#1a1a35"}}>
                    <div onClick={()=>setExpandedPattern(isOpen?null:pi)} style={{cursor:"pointer"}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                        <div style={{fontSize:15,fontWeight:800,color:pat.color}}>{pat.name}</div>
                        <div style={{fontSize:11,color:patDone===patProbs.length?"#10B981":pat.color}}>{patDone}/{patProbs.length} ✓</div>
                      </div>
                      <div style={{fontSize:10,color:"#888",lineHeight:1.5,marginBottom:8}}>{pat.when}</div>
                      <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:8}}>
                        {pat.signals.map((s,si)=><span key={si} style={{fontSize:8,padding:"2px 8px",borderRadius:4,background:pat.color+"18",color:pat.color}}>{s}</span>)}
                      </div>
                      <div style={{height:3,background:"#0a0a1a",borderRadius:99,overflow:"hidden"}}>
                        <div style={{height:"100%",width:`${patDone/patProbs.length*100}%`,background:pat.color,transition:"width 0.4s"}}/>
                      </div>
                    </div>
                    {isOpen && (
                      <div style={{marginTop:14}}>
                        <div style={{fontSize:10,color:"#aaa",background:pat.color+"10",borderRadius:8,padding:"10px 12px",marginBottom:12,borderLeft:`2px solid ${pat.color}`,lineHeight:1.6}}>
                          💡 {pat.tip}
                        </div>
                        {patProbs.map(prob=>{
                          const isDone = solved[prob.id];
                          return (
                            <div key={prob.id} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:"1px solid #111"}}>
                              <div onClick={()=>toggleSolve(prob.id)} style={{...S.checkbox, borderColor:isDone?pat.color:"#333", background:isDone?pat.color:"transparent", cursor:"pointer", flexShrink:0}}>
                                {isDone&&<span style={{color:"#000",fontSize:9,fontWeight:900}}>✓</span>}
                              </div>
                              <a href={prob.url} target="_blank" rel="noreferrer" style={{fontSize:11,color:isDone?"#555":pat.color,fontWeight:600,textDecoration:isDone?"line-through":"none",flex:1}}>
                                {prob.name}
                              </a>
                              <span style={{fontSize:8,padding:"1px 7px",borderRadius:3,background:DIFF_COLOR[prob.diff]+"22",color:DIFF_COLOR[prob.diff]}}>{prob.diff}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── TIPS ── */}
        {activeTab === "tips" && (
          <div style={S.page}>
            <div style={S.pageHeader}>
              <h2 style={S.pageTitle}><span style={{color:"#F59E0B"}}>◆</span> TIPS & TRICKS</h2>
              <div style={{color:"#555",fontSize:11}}>Everything beyond solving problems — read before every mock</div>
            </div>

            {/* Complexity table */}
            <div style={{...S.sectionTitle,marginTop:0}}><span style={{color:"#00E5FF"}}>⚡</span> COMPLEXITY CHEAT SHEET</div>
            <div style={{overflowX:"auto",marginBottom:28}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
                <thead>
                  <tr>
                    {["Operation","Time","Space","Notes"].map(h=>(
                      <th key={h} style={{padding:"10px 14px",background:"#0a0a1a",color:"#00E5FF",fontWeight:700,letterSpacing:1,borderBottom:"1px solid #1a1a35",textAlign:"left"}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Binary Search","O(log n)","O(1)","Must be sorted"],
                    ["BFS/DFS on Graph","O(V+E)","O(V)","V=vertices, E=edges"],
                    ["Dijkstra","O((V+E) log V)","O(V)","Min-heap required"],
                    ["Heap push/pop","O(log n)","O(n)","Min/Max heap"],
                    ["Sorting","O(n log n)","O(log n)","QuickSort avg"],
                    ["Hash Map get/set","O(1) avg","O(n)","O(n) worst case"],
                    ["Union-Find","O(α(n)) ≈ O(1)","O(n)","With path compression"],
                    ["1D DP","O(n)","O(1) optimized","Rolling variable"],
                    ["2D DP","O(n²)","O(n) rolling","Row by row optimization"],
                    ["Trie insert/search","O(L)","O(n×L)","L = word length"],
                  ].map(([op,tc,sc,note],i)=>(
                    <tr key={i} style={{borderBottom:"1px solid #111"}}>
                      <td style={{padding:"9px 14px",color:"#ccc",background:i%2===0?"#0c0c1e":"#0a0a1a"}}>{op}</td>
                      <td style={{padding:"9px 14px",color:"#10B981",fontWeight:700,background:i%2===0?"#0c0c1e":"#0a0a1a"}}>{tc}</td>
                      <td style={{padding:"9px 14px",color:"#A855F7",fontWeight:700,background:i%2===0?"#0c0c1e":"#0a0a1a"}}>{sc}</td>
                      <td style={{padding:"9px 14px",color:"#555",background:i%2===0?"#0c0c1e":"#0a0a1a"}}>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {TIPS.map((section,si)=>{
              const isOpen = expandedTip===si;
              return (
                <div key={si} style={{...S.tipSection, borderLeft:`4px solid ${section.color}`}}>
                  <div onClick={()=>setExpandedTip(isOpen?null:si)} style={{display:"flex",alignItems:"center",gap:12,cursor:"pointer",padding:"14px 18px"}}>
                    <span style={{fontSize:20}}>{section.icon}</span>
                    <span style={{fontWeight:800,color:"#eee",fontSize:14,flex:1}}>{section.cat}</span>
                    <span style={{fontSize:16,color:"#555",transform:isOpen?"rotate(90deg)":"none",transition:"transform 0.2s"}}>›</span>
                  </div>
                  {isOpen && (
                    <div style={{padding:"0 18px 18px"}}>
                      {section.items.map((item,ii)=>(
                        <div key={ii} style={{fontSize:11,color:"#aaa",padding:"8px 12px",marginBottom:6,background:"#08080f",borderRadius:8,borderLeft:`2px solid ${section.color}44`,lineHeight:1.6}}>
                          {item}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Resources */}
            <div style={S.sectionTitle}><span style={{color:"#14B8A6"}}>🔗</span> RESOURCES & BOOKMARKS</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:10}}>
              {[
                {label:"NeetCode 150",url:"https://neetcode.io/practice",color:"#00E5FF"},
                {label:"Blind 75 List",url:"https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions",color:"#A855F7"},
                {label:"Striver SDE Sheet",url:"https://takeuforward.org/interviews/strivers-sde-sheet-top-coding-interview-problems/",color:"#FF6B35"},
                {label:"GFG 160 Days",url:"https://www.geeksforgeeks.org/gfg-160-series/",color:"#10B981"},
                {label:"LeetCode Contest",url:"https://leetcode.com/contest/",color:"#EF4444"},
                {label:"NeetCode YouTube",url:"https://www.youtube.com/@NeetCode",color:"#EC4899"},
                {label:"Striver YouTube",url:"https://www.youtube.com/@takeUforward",color:"#F59E0B"},
                {label:"CP-Algorithms",url:"https://cp-algorithms.com/",color:"#14B8A6"},
              ].map(({label,url,color})=>(
                <a key={label} href={url} target="_blank" rel="noreferrer" style={{display:"block",padding:"12px 16px",background:"#0c0c1e",borderRadius:10,border:`1px solid ${color}33`,color:color,fontSize:12,fontWeight:700,textDecoration:"none",transition:"background 0.2s"}}>
                  🔗 {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* NOTE MODAL */}
      {noteTarget && (
        <div style={S.modal} onClick={e=>{if(e.target===e.currentTarget)setNoteTarget(null)}}>
          <div style={S.modalBox}>
            <div style={{fontSize:14,fontWeight:800,color:"#eee",marginBottom:4}}>
              {PROBLEMS.find(p=>p.id===noteTarget)?.name}
            </div>
            <div style={{fontSize:10,color:"#555",marginBottom:14}}>Your personal notes for this problem</div>
            <textarea value={noteDraft} onChange={e=>setNoteDraft(e.target.value)}
              placeholder="Add your approach, edge cases, complexity notes, mistakes to avoid..."
              style={S.noteTextarea}/>
            <div style={{display:"flex",gap:10,marginTop:14}}>
              <button onClick={saveNote} style={S.saveBtnPrimary}>Save Note</button>
              <button onClick={()=>setNoteTarget(null)} style={S.saveBtnSecondary}>Cancel</button>
              {notes[noteTarget] && <button onClick={()=>{const n={...notes};delete n[noteTarget];setNotes(n);save("ansh_notes",n);setNoteTarget(null);}} style={{...S.saveBtnSecondary,color:"#EF4444",borderColor:"#EF444433"}}>Delete</button>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── STYLES ─────────────────────────────────────────────────────────────────
const styles = {
  root:{display:"flex",minHeight:"100vh",background:"#050510",color:"#ccc",fontFamily:"'JetBrains Mono','Fira Code','Courier New',monospace",fontSize:12,position:"relative",overflow:"hidden"},
  scanlines:{position:"fixed",inset:0,backgroundImage:"repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,229,255,0.015) 2px,rgba(0,229,255,0.015) 4px)",pointerEvents:"none",zIndex:0},
  sidebar:{width:220,minWidth:220,background:"linear-gradient(180deg,#08081A 0%,#050510 100%)",borderRight:"1px solid #1a1a35",display:"flex",flexDirection:"column",position:"sticky",top:0,height:"100vh",zIndex:10},
  sideTop:{padding:"24px 16px 16px",borderBottom:"1px solid #0d0d25"},
  logo:{fontSize:28,textAlign:"center",marginBottom:4},
  logoName:{fontSize:22,fontWeight:900,color:"#FFD700",textAlign:"center",letterSpacing:4},
  logoSub:{fontSize:8,color:"#333",textAlign:"center",letterSpacing:3,marginBottom:12},
  lcBadge:{display:"block",textAlign:"center",fontSize:9,color:"#00E5FF",background:"#00E5FF15",border:"1px solid #00E5FF33",borderRadius:6,padding:"5px",textDecoration:"none"},
  lcBadgeEmpty:{width:"100%",fontSize:9,color:"#333",background:"none",border:"1px dashed #1a1a35",borderRadius:6,padding:"5px",cursor:"pointer"},
  sideProgress:{padding:"12px 16px",borderBottom:"1px solid #0d0d25"},
  sideProgLabel:{display:"flex",justifyContent:"space-between",marginBottom:6},
  progressBar:{height:4,background:"#0a0a1a",borderRadius:99,overflow:"hidden"},
  progressFill:{height:"100%",borderRadius:99,transition:"width 0.5s"},
  streakBox:{display:"flex",alignItems:"center",gap:12,padding:"12px 16px",borderBottom:"1px solid #0d0d25"},
  nav:{flex:1,padding:"8px 0",overflowY:"auto"},
  navBtn:{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"10px 16px",background:"none",border:"none",cursor:"pointer",color:"#555",fontSize:11,fontWeight:600,letterSpacing:0.5,position:"relative",transition:"color 0.2s"},
  navBtnActive:{color:"#00E5FF",background:"#00E5FF08"},
  navIndicator:{position:"absolute",left:0,top:"20%",bottom:"20%",width:2,background:"#00E5FF",borderRadius:99},
  sideFooter:{padding:"12px 16px",borderTop:"1px solid #0d0d25"},
  main:{flex:1,overflowY:"auto",position:"relative",zIndex:1},
  page:{padding:"28px 32px",maxWidth:1100,margin:"0 auto"},
  pageHeader:{marginBottom:24},
  pageTitle:{margin:0,fontSize:20,fontWeight:900,color:"#eee",letterSpacing:-0.5},
  sectionTitle:{fontSize:11,fontWeight:700,color:"#555",letterSpacing:2,marginBottom:14,marginTop:28,display:"flex",alignItems:"center",gap:8},
  // Hero
  hero:{position:"relative",padding:"36px 32px",background:"linear-gradient(135deg,#08081a 0%,#0d0d22 100%)",borderRadius:16,border:"1px solid #1a1a35",marginBottom:28,overflow:"hidden"},
  heroGlow:{position:"absolute",top:-60,right:-60,width:200,height:200,background:"radial-gradient(circle,#8B5CF622 0%,transparent 70%)",pointerEvents:"none"},
  heroContent:{position:"relative",zIndex:1},
  heroTag:{fontSize:9,color:"#A855F7",letterSpacing:3,fontWeight:700,marginBottom:8,background:"#A855F618",display:"inline-block",padding:"3px 10px",borderRadius:4},
  heroTitle:{margin:"0 0 8px",fontSize:32,fontWeight:900,lineHeight:1.1},
  heroSub:{margin:"0 0 14px",fontSize:12,color:"#555",fontStyle:"italic"},
  lcInput:{background:"#0a0a1a",border:"1px solid #1a1a35",borderRadius:8,padding:"8px 14px",color:"#eee",fontSize:11,flex:1,outline:"none",fontFamily:"inherit"},
  lcSaveBtn:{background:"#00E5FF",border:"none",borderRadius:8,padding:"8px 16px",color:"#000",fontWeight:700,cursor:"pointer",fontSize:11,fontFamily:"inherit"},
  lcEditBtn:{fontSize:10,color:"#00E5FF",background:"#00E5FF10",border:"1px solid #00E5FF33",borderRadius:8,padding:"7px 14px",cursor:"pointer",fontFamily:"inherit"},
  // Stats
  statsGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:12,marginBottom:24},
  statCard:{background:"#0b0b1e",borderRadius:12,padding:"16px",border:"1px solid",position:"relative",overflow:"hidden"},
  // Categories
  catGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:10,marginBottom:8},
  catCard:{background:"#0b0b1e",borderRadius:10,padding:"14px",border:"1px solid #1a1a35",cursor:"pointer",transition:"border-color 0.2s"},
  // Recent
  recentList:{background:"#0b0b1e",borderRadius:12,border:"1px solid #1a1a35",overflow:"hidden"},
  recentItem:{display:"flex",alignItems:"center",gap:12,padding:"10px 16px",borderBottom:"1px solid #0d0d1a"},
  // Pattern tracker
  masterBar:{background:"#0b0b1e",borderRadius:14,padding:"20px 24px",border:"1px solid #1a1a35",marginBottom:24,boxShadow:"0 0 30px #00E5FF08"},
  patternSection:{background:"#0b0b1e",borderRadius:14,border:"1px solid #1a1a35",marginBottom:16,overflow:"hidden"},
  patternHeader:{padding:"16px 20px",borderBottom:"1px solid",display:"flex",justifyContent:"space-between",alignItems:"center"},
  trackerGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:10,padding:"16px"},
  trackerCard:{borderRadius:10,padding:"12px",border:"1px solid",transition:"all 0.2s"},
  // Problem bank
  filterRow:{display:"flex",flexDirection:"column",gap:10,marginBottom:20},
  filterGroup:{display:"flex",gap:6,flexWrap:"wrap"},
  searchInput:{background:"#0b0b1e",border:"1px solid #1a1a35",borderRadius:8,padding:"9px 14px",color:"#eee",fontSize:11,outline:"none",fontFamily:"inherit",width:"100%"},
  filterBtn:{background:"#0b0b1e",border:"1px solid #1a1a35",borderRadius:6,padding:"5px 12px",color:"#666",cursor:"pointer",fontSize:10,fontWeight:700,transition:"all 0.2s",fontFamily:"inherit"},
  problemList:{display:"flex",flexDirection:"column",gap:8},
  problemRow:{borderRadius:10,padding:"12px 14px",border:"1px solid",display:"flex",gap:12,transition:"all 0.2s"},
  // Schedule
  weekCard:{background:"#0b0b1e",borderRadius:14,border:"1px solid",marginBottom:12,overflow:"hidden"},
  weekHeader:{padding:"16px 20px",display:"flex",justifyContent:"space-between",alignItems:"center"},
  weekProblems:{padding:"0 20px 16px"},
  weekProbRow:{display:"flex",alignItems:"center",gap:10,padding:"8px 10px",borderRadius:8,marginBottom:6,border:"1px solid",transition:"all 0.2s"},
  // Patterns guide
  patternsGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:14},
  patternCard:{background:"#0b0b1e",borderRadius:14,padding:"18px",border:"1px solid #1a1a35",borderTop:"3px solid"},
  // Tips
  tipSection:{background:"#0b0b1e",borderRadius:12,border:"1px solid #1a1a35",marginBottom:12,overflow:"hidden"},
  // Checkbox
  checkbox:{width:18,height:18,borderRadius:4,border:"2px solid",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.15s",flexShrink:0},
  // Status select
  statusSelect:{background:"#0a0a1a",border:"1px solid",borderRadius:6,padding:"3px 6px",cursor:"pointer",fontSize:10,fontWeight:700,fontFamily:"inherit",outline:"none"},
  // Note
  notePreview:{fontSize:9,color:"#666",background:"#0a0a1a",borderRadius:6,padding:"5px 8px",marginTop:6,borderLeft:"2px solid #333",fontStyle:"italic"},
  noteBtn:{background:"none",border:"1px solid #1a1a35",borderRadius:6,padding:"4px 8px",cursor:"pointer",color:"#555",fontSize:10,fontFamily:"inherit"},
  solveLink:{fontSize:10,color:"#00E5FF",background:"#00E5FF10",border:"1px solid #00E5FF22",borderRadius:6,padding:"4px 10px",textDecoration:"none",fontWeight:700},
  // Modal
  modal:{position:"fixed",inset:0,background:"rgba(0,0,0,0.8)",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",padding:20,backdropFilter:"blur(4px)"},
  modalBox:{background:"#0d0d22",borderRadius:16,padding:28,width:"100%",maxWidth:500,border:"1px solid #1a1a35"},
  noteTextarea:{width:"100%",minHeight:140,background:"#080818",border:"1px solid #1a1a35",borderRadius:10,padding:"12px 14px",color:"#eee",fontSize:11,fontFamily:"'JetBrains Mono','Courier New',monospace",resize:"vertical",outline:"none",boxSizing:"border-box"},
  saveBtnPrimary:{flex:1,background:"#A855F6",border:"none",borderRadius:9,padding:"10px",cursor:"pointer",color:"#fff",fontWeight:700,fontSize:12,fontFamily:"inherit"},
  saveBtnSecondary:{background:"#1a1a35",border:"1px solid #2a2a45",borderRadius:9,padding:"10px 16px",cursor:"pointer",color:"#888",fontSize:12,fontFamily:"inherit"},
};
