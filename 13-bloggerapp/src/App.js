import React from "react";

const book = { title: "React Essentials", author: "John Smith" };
const blog = { title: "Learning React", author: "Tech Blogger" };
const course = { title: "React Development", duration: "8 weeks" };

function BookDetails({ data }) {
  return <section><h2>{data.title}</h2><p>Author: {data.author}</p></section>;
}
function BlogDetails({ data }) {
  return <section><h2>{data.title}</h2><p>By: {data.author}</p></section>;
}
function CourseDetails({ data }) {
  return <section><h2>{data.title}</h2><p>Duration: {data.duration}</p></section>;
}

export default function App() {
  const showBook = true;
  const type = "blog";
  const items = ["Book", "Blog", "Course"];

  return (
    <div style={{ padding: 30 }}>
      <h1>Blogger App</h1>
      {showBook && <BookDetails data={book} />}
      {type === "blog" ? <BlogDetails data={blog} /> : <CourseDetails data={course} />}
      {items.map(item => <p key={item}>{item} available</p>)}
    </div>
  );
}
