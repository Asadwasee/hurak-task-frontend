import React, { useState } from "react";
import Modal from "./Modal";

export default function CoursesCRUD({ initialCourses = [] }) {
  const [courses, setCourses] = useState(initialCourses);
  const [newCourse, setNewCourse] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [showModal, setShowModal] = useState(false);

  // Create
  const handleAdd = (e) => {
    e.preventDefault();
    if (!newCourse.trim()) return;
    setCourses([...courses, newCourse.trim()]);
    setNewCourse("");
  };

  // Delete
  const handleDelete = (index) => {
    if (!confirm("Delete this course?")) return;
    setCourses(courses.filter((_, i) => i !== index));
  };

  // Edit
  const openEdit = (index) => {
    setEditIndex(index);
    setEditValue(courses[index]);
    setShowModal(true);
  };

  const handleUpdate = () => {
    if (!editValue.trim()) return;
    setCourses(courses.map((c, i) => (i === editIndex ? editValue.trim() : c)));
    setShowModal(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      {/* --- Courses List Box --- */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
                <table className="min-w-full border-collapse">
          <thead>
            <tr className="text-left text-sm text-gray-600 bg-gray-100">
              <th className="py-2 px-3 border-b">#</th>
              <th className="py-2 px-3 border-b">Course Name</th>
              <th className="py-2 px-3 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.length === 0 && (
              <tr>
                <td
                  colSpan="3"
                  className="text-center py-4 text-gray-500 italic"
                >
                  No courses added yet
                </td>
              </tr>
            )}
            {courses.map((c, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="py-2 px-3">{i + 1}</td>
                <td className="py-2 px-3">{c}</td>
                <td className="py-2 px-3">
                  <button
                    onClick={() => handleDelete(i)}
                    className="px-3 py-1 text-sm mr-2 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => openEdit(i)}
                    className="px-3 py-1 text-sm bg-sky-500 text-white rounded hover:bg-sky-600"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- Add New Course Box --- */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold mb-4 text-black pb-2">
          Add New Course
        </h2>

        <form onSubmit={handleAdd}>
          <div className="flex gap-3 mt-2">
            <input
              value={newCourse}
              onChange={(e) => setNewCourse(e.target.value)}
              className="flex-1 py-2 px-3 border rounded focus:ring-2 focus:ring-sky-400"
              placeholder="Enter course name"
            />
            <button className="px-5 py-2 bg-sky-600 text-white rounded hover:bg-sky-700">
              Save
            </button>
          </div>
        </form>
      </div>

      {/* --- Modal --- */}
      <Modal
        show={showModal}
        onClose={() => setShowModal(false)}
        title="Edit Course"
      >
        <label className="block text-sm mb-1">Edit course</label>
        <input
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          className="w-full border rounded py-2 px-3 mb-4 focus:ring-2 focus:ring-sky-400"
        />
        <div className="flex justify-end gap-2">
          <button
            onClick={() => setShowModal(false)}
            className="px-4 py-2 border rounded"
          >
            Close
          </button>
          <button
            onClick={handleUpdate}
            className="px-4 py-2 bg-sky-600 text-white rounded"
          >
            Update
          </button>
        </div>
      </Modal>
    </div>
  );
}
