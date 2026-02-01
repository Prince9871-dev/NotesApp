import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [tasks, setTasks] = useState([]);

  const submithandler = (e) => {
    e.preventDefault();

    if (!title || !details) return;

    setTasks([...tasks, { title, details }]);

    setTitle("");
    setDetails("");
  };

  // ✅ DELETE HANDLER
  const deleteNote = (idx) => {
    const filteredTasks = tasks.filter((_, i) => i !== idx);
    setTasks(filteredTasks);
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 md:px-10 py-8">
      <div className="flex flex-col lg:flex-row gap-10">

        {/* LEFT SECTION – ADD NOTES */}
        <form
          onSubmit={submithandler}
          className="w-full lg:w-1/2 flex flex-col gap-4"
        >
          <h1 className="text-3xl font-semibold">Add Notes</h1>

          <input
            type="text"
            placeholder="Enter Notes Heading"
            className="px-5 py-3 border-2 border-white bg-transparent outline-none rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Write Details"
            className="px-5 py-3 h-40 border-2 border-white bg-transparent outline-none rounded resize-none"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          ></textarea>

          <button
            className="
              bg-white 
              text-black 
              py-3 
              rounded 
              font-medium
              active:scale-95
              transition
            "
          >
            Add Note
          </button>
        </form>

        {/* RIGHT SECTION – NOTES DISPLAY */}
        <div className="lg:w-1/2 lg:border-l-2 p-10">
          <h1 className="text-4xl font-bold">Recent Notes</h1>

          <div className="flex flex-wrap items-start gap-5 mt-6 h-[90%] overflow-auto">
            {tasks.map((elem, idx) => {
              return (
                <div
                  key={idx}
                  className="
                    flex justify-between flex-col items-start
                    relative h-52 w-40 rounded-xl text-black
                    pt-9 pb-4 px-4
                    bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]
                    bg-cover
                  "
                >
                  <div>
                    <h3 className="leading-tight text-lg font-bold">
                      {elem.title}
                    </h3>
                    <p className="mt-2 leading-tight text-xs font-semibold text-gray-600">
                      {elem.details}
                    </p>
                  </div>

                  <button
                    onClick={() => deleteNote(idx)}
                    className="
                      w-full
                      bg-red-500
                      py-1
                      text-xs
                      rounded
                      font-bold
                      text-white
                      active:scale-95
                      transition
                    "
                  >
                    Delete
                  </button>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;
