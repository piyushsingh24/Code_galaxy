const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Blog = require('./models/Blog');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const blogs = [
  {
    title: 'Mastering Linked Lists',
    content: 'Linked lists are fundamental data structures. In this post, we explore the different types (single, double, circular) and how to implement them in JavaScript...',
    author: 'John Doe',
    tags: ['LinkedList', 'DataStructures', 'Tutorial'],
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80',
  },
  {
    title: 'Understanding Binary Trees',
    content: 'Binary trees are a powerful way to organize data hierarchically. We will cover tree traversal algorithms like In-order, Pre-order, and Post-order...',
    author: 'Jane Smith',
    tags: ['Tree', 'BinaryTree', 'Algorithms'],
    image: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80',
  },
  {
    title: 'The Power of JavaScript Variables',
    content: 'Variable scoping is a common source of bugs in JavaScript. Learn the difference between var, let, and const, and when to use each...',
    author: 'Dev Mike',
    tags: ['Variable', 'JavaScript', 'WebDev'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
  }
];

const importData = async () => {
  try {
    await Blog.deleteMany();

    // Find a default user to associate with blogs
    let user = await User.findOne();
    if (!user) {
      console.warn('No user found to associate blogs with. Please register a user first.');
      process.exit();
    }

    const sampleBlogs = blogs.map(blog => {
      return { ...blog, user: user._id };
    });

    await Blog.insertMany(sampleBlogs);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Blog.deleteMany();
    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
