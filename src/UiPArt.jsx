import React from 'react'
// import { useEffect } from 'react';
import { useState } from 'react';

const UiPArt = () => {

    const [showModal, setShowModal] = useState(false);
  return (
    <div>
     <div className='flex flex-col '>
         <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            new
            </button>
              <button
             className=''
             
             >
              timer
            </button>
              <button
                
              >
                stop watch
              </button>
     </div>

      <div className={`fixed inset-0  ${showModal ? "bg-black/70" : "bg-opacity-0 pointer-events-none"}`} ></div>
    
         <div>

           <div
          className={`bg-white rounded-lg p-6 w-96 shadow-lg transform transition-all duration-300 ${
            showModal ? "scale-100 opacity-100" : "scale-95 opacity-0"
          }`}
        >
          <h2 className="text-xl font-semibold mb-4">Add Product</h2>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Product Name"
              className="w-full border p-2 rounded"
            />
            <input
              type="number"
              placeholder="Price"
              className="w-full border p-2 rounded"
            />
            <textarea
              placeholder="Description"
              className="w-full border p-2 rounded"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Save
              </button>
            </div>
          </form>
        </div>
         </div>
    </div>
  )
}

export default UiPArt;