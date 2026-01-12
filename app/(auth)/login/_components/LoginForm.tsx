"use client"
import React, { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { setUser } from "../../../../redux/user/userSlice"
import { useRouter } from "next/navigation"

interface LoginResponse {
  access_token: string
  USERNAME: string
  USE_ID: string
  [key: string]: any
}

interface UserLoginData {
  user: boolean
  access_token: string
  username: string
  use_id: string
}

interface RootState {
  user: {
    user: boolean
  }
}

const LoginForm: React.FC = () => {
  const dispatch = useDispatch()
  const router = useRouter()

  const [check, setCheck] = useState<boolean>(false)
  const [username, setUsername] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const apiUrl = `${process.env.NEXT_PUBLIC_REACT_APP_CDN_PATH}oauth/token`

  function getAllTask(data: LoginResponse) {
    const mCheck = data ? true : false

    const loginData: UserLoginData = {
      user: mCheck,
      access_token: data.access_token,
      username: data.USERNAME.toString(),
      use_id: data.USE_ID,
    }
    dispatch(setUser(loginData))
    setCheck(mCheck)
    setErrorMessage(null)
    setIsLoading(false)
  }

  function sendHttpRequest(
    url: string,
    method: string,
    payload: URLSearchParams,
    action: (data: LoginResponse, key?: string) => void,
    accessToken?: string,
    key?: string
  ) {
    setIsLoading(true)
    fetch(url, {
      method,
      body: payload.toString(),
      headers: {
        "Content-Type": "application/x-www-form-urlencoded", // Fixed: Changed from application/json
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Invalid credentials or server error")
        }
        return response.json() as Promise<LoginResponse>
      })
      .then((data) => {
        action(data, key)
      })
      .catch((error: Error) => {
        setErrorMessage(error.message)
        setIsLoading(false)
      })
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault() // Prevent form submission
    
    if (!username.trim() || !password.trim()) {
      setErrorMessage("Please enter both username and password")
      return
    }

    const params = new URLSearchParams({
      grant_type: "password",
      username: username.trim(),
      password: password.trim(),
    })

    sendHttpRequest(apiUrl, "POST", params, getAllTask)
  }

  // Handle redirect after successful login
  useEffect(() => {
    if (check) {
      router.push("/dashboard")
    }
  }, [check, router])

  const bool = useSelector((state: RootState) => state.user.user)

  return (
    <div id="login-page" className="flex min-h-screen items-center justify-center bg-white">
      <section id="section-login" className="w-full max-w-4xl py-12">
        <div className="container mx-auto">
          <div className="px-4 md:px-0">
            <h1 className="mb-8 text-center text-4xl text-blue-600">Secure Checkout</h1>

            <div className="md:flex">
              <div className="mb-8 pr-8 md:w-1/2">
                <p className="mb-4 text-center text-gray-600">
                  To find inventory and country specific catalogues we need you to select where you are located.
                </p>

                <div className="flex flex-wrap gap-6">
                  <div className="w-full md:w-1/2">
                    <button className="w-full rounded-lg border border-gray-300 bg-white p-4 shadow-md">
                      <img src="/media/login/canada.jpg" alt="Canadian Flag" className="mx-auto h-24 w-24" />
                      <span className="mt-2 block text-center hover:text-yellow-400">Shop Canadian Site</span>
                    </button>
                  </div>

                  <div className="w-full md:w-1/2">
                    <button className="w-full rounded-lg border border-gray-300 bg-white p-4 shadow-md">
                      <img src="/media/login/america.png" alt="American Flag" className="mx-auto h-24 w-24" />
                      <span className="mt-2 block text-center hover:text-yellow-400">Shop American Site</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="pl-8 md:w-1/2">
                <div className="w-full md:ml-auto">
                  <h2 className="mb-8 flex items-center text-2xl">
                    <i className="fas fa-user-circle mr-2 text-blue-600"></i> Sign In
                  </h2>
                  <p className="mb-4 text-gray-600">If you have an account, sign in with your email address.</p>

                  {errorMessage && (
                    <div className="mb-4 rounded-md bg-red-50 p-3 text-red-700">
                      {errorMessage}
                    </div>
                  )}

                  <form onSubmit={handleLogin} className="mb-8">
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700">Username</label>
                      <input
                        type="text"
                        placeholder="Please Enter Your Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        autoFocus
                        disabled={isLoading}
                        className="mx-1 mt-1 block w-full rounded-full bg-gray-100 p-2 text-customblack shadow-md focus:outline-none disabled:opacity-50"
                      />
                    </div>

                    <div className="relative mb-4">
                      <label className="block text-sm font-medium text-gray-700">Password</label>
                      <input
                        placeholder="Please Enter Your Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={isLoading}
                        className="mx-1 mt-1 block w-full rounded-full bg-gray-100 p-2 text-customblack shadow-md focus:outline-none disabled:opacity-50"
                      />
                    </div>

                    <div className="flex gap-4">
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-1/2 rounded-full bg-yellow-400 px-4 py-3 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isLoading ? "Signing In..." : "Sign In"}
                      </button>
                      <div className="flex w-1/2 items-center justify-end text-xs">
                        <span className="cursor-pointer text-blue-600">Forgot Password?</span>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center">
              <span className="mr-4 text-2xl text-blue-600">
                <i className="fas fa-lock"></i>
              </span>
              <div>
                <h5 className="text-lg">Security & Privacy</h5>
                <p className="text-sm">
                  Every transaction on naturalcalm.ca is secure. Any personal information you give us will be handled
                  accordingly to our{" "}
                  <a href="#" className="text-blue-600">
                    Privacy Policy
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LoginForm