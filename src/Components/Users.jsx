import React, { useContext } from 'react'
import { userContext } from '../Context/DataContext';

const Users = () => {
  const { users, setusers } = useContext(userContext)
  const DeleteHandler = (id) => {
    const filterUsers = users.filter((users) => users.id != id);
    setusers(filterUsers);
  }
  const userRenders = users.map((users) => {
    return (
      <div className="flex flex-col items-center mt-8">

        <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-sm p-4">
          <h3 className="text-lg font-semibold text-center mb-3 text-gray-700">
            User List
          </h3>

          <ul className="space-y-3">
            <li
              key={users.id}
              className="flex justify-between items-center p-3 rounded-xl border border-gray-200 hover:shadow-md transition-all duration-200"
            >
              <div className="flex flex-col">
                <span className="text-gray-800 font-semibold text-base">
                  {users.Username}
                </span>
                <small className="text-gray-500 text-sm">{users.email}</small>
              </div>

              <button
                onClick={() => DeleteHandler(users.id)}
                className="text-red-500 hover:text-white hover:bg-red-500 border border-red-500 px-3 py-1 rounded-lg text-sm transition-all duration-200"
              >
                Delete
              </button>
            </li>
          </ul>
        </div>
      </div>

    )
  })

  return (
    <ul className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-sm p-6 mx-auto mt-8 text-center">
      <h2 className="mb-5 font-bold text-2xl text-gray-700">
        List of Registered Users
      </h2>

      {users.length > 0 ? (
        <div className="space-y-3">{userRenders}</div>
      ) : (
        <h1 className="bg-red-100 text-red-600 p-3 rounded-xl font-semibold text-lg shadow-sm">
          Data Not Found!
        </h1>
      )}
    </ul>

  )
}

export default Users