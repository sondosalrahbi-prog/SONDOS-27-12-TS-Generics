// Task 6: blog-report (Hard)
// Use generics, types and requests in one small program.
//
// - Follow the seven steps in the comment.
// - Do not use any.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 10 users, 100 posts
// Leanne Graham: 10 posts
// Ervin Howell: 10 posts
// Clementine Bauch: 10 posts
const API = "https://jsonplaceholder.typicode.com";

// Step 1: Interfaces
interface User {
  id: number;
  name: string;
}

interface Post {
  id: number;
  userId: number;
  title: string;
}

// Step 2: Generic Fetch Function
async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(API + path);

  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }

  return response.json();
}

// Step 3: Load Users and Posts
const [users, posts] = await Promise.all([
  getJson<User[]>("/users"),
  getJson<Post[]>("/posts")
]);

// Step 4: Generic Count Function
function countBy<T>(
  items: T[],
  getKey: (item: T) => number
): Record<number, number> {

  const counts: Record<number, number> = {};

  for (const item of items) {
    const key = getKey(item);

    counts[key] = (counts[key] ?? 0) + 1;
  }

  return counts;
}

// Step 5: Count Posts for Each User
const postCounts = countBy(posts, post => post.userId);

// Step 6: Print Total Users and Posts
console.log(`${users.length} users, ${posts.length} posts`);

// Step 7: Print First Three Users
users.slice(0, 3).forEach(user => {
  console.log(`${user.name}: ${postCounts[user.id] ?? 0} posts`);
});