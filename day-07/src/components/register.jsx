function RegisterComponent() {
    return (
        <div className="text-center text-[#ffffff] p-5 font-sans">
            <p className="pb-4">Ready to watch? Enter your email to create or restart your membership.</p>
            <div>
                <input type="email" name="email" id="email" placeholder="Email address" className="w-96 p-2 mr-2 bg-[rgb(45,45,45)] rounded-md  border-2 border-gray-400 focus:border-white  focus:ring-white focus:outline-none" />
                <button className="bg-red-600 text-white text-center font-bold p-2 rounded-md border-2 border-red-600 cursor-pointer hover:bg-red-700 " >
                    Get Started &gt;
                </button>
            </div>
        </div>
    )
}
export default RegisterComponent;