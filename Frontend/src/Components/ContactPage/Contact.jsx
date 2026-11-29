import {React,useState} from 'react'
import axios from 'axios'
const Contact = () => {
const [message, setMessage] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault()
        const formData = new FormData(e.target)
        const data = Object.fromEntries(formData.entries());

        axios.post("https://my-portfolio-0h1p.onrender.com/api/contact/contacts", data)
         .then(() => {
            setMessage("Message sent successfully!");

            form.reset();

            setTimeout(() => {
                setMessage("");
            }, 3000);
        })
        .catch((err) => {
            console.log(err);
            setMessage("Failed to send message. Please try again.");

            setTimeout(() => {
                setMessage("");
            }, 3000);
        });

        e.target[0].value = ""
        e.target[1].value = ""
        e.target[2].value = ""
        e.target[3].value = ""
        e.target[4].value = ""

    }



    return (
        <section className='container pt-30 pb-40 pr-[2pr-624px]' id="contact">
            <h1 className='text-white font-black text-[40px]  md:text-6xl mb-10'>Contact <span className='font-bold bg-linear-to-b from-sky-400 to-blue-600 bg-clip-text text-transparent'>Me</span></h1>
            <form action="" onSubmit={handleSubmit} id="form" className='flex flex-col gap-5 m-auto p-5 card'>
                <div className='gap-4 md:flex'>
                    <div className='flex flex-col w-full md:m-0  mb-[20px]'>
                        <label htmlFor='userName'>full name</label>
                        <input type="text" name='userName' id='userName' placeholder='enter your full name' className='border-none outline-none bg-blue-900 p-2 rounded-xl' required />
                    </div>

                    <div className='flex flex-col w-full'>
                        <label htmlFor="email">email address</label>
                        <input type="email" name="email" placeholder='enter your email' required />
                    </div>

                </div>
                <div className='gap-4 md:flex'>
                    <div className='flex flex-col w-full md:m-0  mb-[20px]'>
                        <label htmlFor="contact">contact no</label>
                        <input type="text" name="userContact" id='contact' placeholder='enter your phone number' required />
                    </div>
                    <div className='flex flex-col w-full'>
                        <label htmlFor="budget">budget</label>
                        <select name="budget" id="budget" className='p-2' required>
                            <option value="">select range</option>
                            <option value="Under Rs.1500">Under Rs.1500</option>
                            <option value="Rs.1,500 - Rs.3,000">Rs.1,500 - Rs.3,000</option>
                            <option value="Rs.3,000 - Rs.5,000">Rs.3,000 - Rs.5,000</option>
                            <option value="Rs.5,000 - Rs.10,000">Rs.5,000 - Rs.10,000</option>
                            <option value="Rs.10,000+">Rs.10,000+</option>
                        </select>
                    </div>
                </div>
                <div className='flex flex-col'>
                    <label htmlFor="aboutProject">about project</label>
                    <textarea name="aboutProject" id="aboutProject" placeholder='write about project...' required></textarea>
                </div>
                {message && (
                    <div className={`mt-3 text-sm font-medium text-center ${message.includes("successfully")
                            ? "text-green-500"
                            : "text-red-500"
                        }`}>
                        {message}
                    </div>
                )}
                <button type="submit" className='bg-blue-500 rounded-2xl pr-4 pl-4 pt-2 pb-2 text-2xl font-semibold cursor-pointer hover:bg-blue-600'>Submit</button>
            </form>

        </section>
    )
}

export default Contact