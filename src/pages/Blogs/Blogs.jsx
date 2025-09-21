import React from 'react';
import { FaRegRegistered } from 'react-icons/fa';
import { GrUserExpert } from 'react-icons/gr';
import { MdOutlineEditNote } from 'react-icons/md';
import { useLoaderData } from 'react-router';
import BlogsCard from '../../components/BlogsCard/BlogsCard';

const Blogs = () => {
    const data = useLoaderData();
    return (
        <div className="max-w-6xl min-h-screen mx-auto p-6 space-y-6">
            <div className="bg-gray-100 p-6 rounded-lg text-center border-2 border-blue-50">
                <h2 className="text-2xl font-bold">Blogs</h2>
                <p className="text-gray-600 mt-2">
                    Let's explore some basic concepts that will make you a good developer.
                </p>
            </div>
            {
                data.map(blog => <BlogsCard
                    key={blog.id}
                    blog={blog}
                ></BlogsCard>)
            }
        </div>
    );
};

export default Blogs;