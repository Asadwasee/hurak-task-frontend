import React from 'react';
import Header from '../components/Header';
import CoursesCRUD from '../components/CoursesCRUD';

export default function Home() {
  const categories = [
    'Accounting and Finance',
    'Business',
    'Construction',
    'First Aid',
    'Health and Care',
    'Hospitality',
    'IT and Software',
    'Personal Development',
    'Security'
  ];

  const initialCourses = [
    'Business',
    'Accounting and Finance'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header categories={categories} />
      <main className="pt-8">
        <CoursesCRUD initialCourses={initialCourses} />
      </main>
    </div>
  );
}
