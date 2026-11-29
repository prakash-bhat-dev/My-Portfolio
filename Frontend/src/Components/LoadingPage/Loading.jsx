
import React from 'react'

const Loading = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center loading">
      
      {/* Loading Spinner */}
      <div className="w-14 h-14 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>

      {/* Loading Text */}
      <h2 className="mt-5 text-xl font-semibold">
        Loading...
      </h2>

      <p className="mt-2 text-sm ">
        Please wait while we prepare everything.
      </p>

    </div>
  )
}

export default Loading
