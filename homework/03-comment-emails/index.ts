// Task 3: comment-emails (Medium)
// Write a typed request from the start.
//
// - The path is "/posts/1/comments". One comment has id, name, email and body.
// - Call the interface PostComment. The name Comment is already used by the browser.
// - Write your own getJson<T> like in the class. Check response.ok.
// - Print the number of comments. Then print every email with toLowerCase(), one on a line.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 5
// eliseo@gardner.biz
// jayne_kuhic@sydney.com
// nikita@garfield.biz
// lew@alysha.tv
// hayden@althea.biz

const API = "https://jsonplaceholder.typicode.com";

// Write the interface PostComment, the function getJson<T> and load the comments of post 1.
// Then print: how many comments there are, and every email in small letters.

interface PostComment {
  id: number;
  name: string;
  email: string;
  body: string;
}

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(API + path);

  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }

  return response.json();
}

const comments = await getJson<PostComment[]>("/posts/1/comments");

console.log(comments.length);

comments.forEach(comment => {
  console.log(comment.email.toLowerCase());
});
