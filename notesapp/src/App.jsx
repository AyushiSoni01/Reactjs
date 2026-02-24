import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetail] = useState("");
  const [task, setTask] = useState([]);

  const handler = (e) => {
    e.preventDefault();

    if (title.trim() === "" || details.trim() === "") return;

    setTask([...task, { title, details }]);
    setTitle("");
    setDetail("");
  };

  const deleteNote = (idx) => {
    const copytask = [...task];
    copytask.splice(idx, 1);
    setTask(copytask);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-100 via-white to-blue-100 flex flex-col lg:flex-row">

      {/* LEFT SIDE */}
      <div className="lg:w-1/2 flex items-center justify-center p-10">
        <div className="w-full max-w-md bg-white/70 backdrop-blur-lg shadow-2xl rounded-3xl p-8 border border-white/40">

          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Create a Note
          </h1>
          

          <form onSubmit={handler} className="flex flex-col gap-5">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 rounded-xl text-gray-800 border border-gray-200 focus:ring-2 focus:ring-purple-400 focus:outline-none transition"
              type="text"
              placeholder="Enter Title"
            />

            <textarea
              value={details}
              onChange={(e) => setDetail(e.target.value)}
              className="w-full p-3 h-28 rounded-xl border text-gray-800 border-gray-200 focus:ring-2 focus:ring-purple-400 focus:outline-none transition resize-none"
              placeholder="Enter Details"
            />

            <button className="bg-linear-to-r from-purple-500 to-blue-500 text-white font-semibold py-3 rounded-xl shadow-md hover:scale-105 hover:shadow-lg transition-all duration-200">
              Add Note
            </button>
          </form>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="lg:w-1/2 p-10 border-t lg:border-t-0 lg:border-l border-gray-200">

        <h1 className="text-4xl font-bold text-gray-800 mb-6">
          Your Notes
        </h1>

        {task.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-gray-400 text-lg">
            No notes yet. Start writing something amazing 🚀
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-6 max-h-[70vh] overflow-auto pr-2">
            {task.map((elem, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-2xl p-6 bg-white shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div>
                  <h3 className="text-xl font-bold text-gray-800">
                    {elem.title}
                  </h3>
                  <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                    {elem.details}
                  </p>
                </div>

                <button
                  onClick={() => deleteNote(idx)}
                  className="mt-5 self-start bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;