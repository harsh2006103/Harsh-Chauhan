import { MdOutlineMail } from "react-icons/md";
import { IoMdCall } from "react-icons/io";
import { CiLocationOn } from "react-icons/ci";
import { GoArrowRight } from "react-icons/go";
import { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_o5r8q23",
        "template_yfa0s1d",
        form.current,
        "xCBu0p2_4_O9CJkR0",
      )
      .then(() => {
        alert("Message sent successfully!");
        form.current.reset();
      })
      .catch((error) => {
        console.error(error);
        alert("Failed to send message.");
      });
  };
  return (
    <section id="contact">
      <div className="bg-gradient-to-br from-slate-950 via-[#150a36] to-[#070912] px-5 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 md:grid-cols-1">
            <div>
              <h1 className="text-sm text-[#cf03cf] font-bold ">CONTACT ME</h1>
              <p className="text-6xl font-semibold mt-2 ">Let's Work</p>
              <p className="text-6xl text-[#cf03cf] mt-1">together</p>
              <div className="w-30 h-1 rounded-full mt-5 bg-gradient-to-r from-white to-[#cf03fc]"></div>
              <p className="mt-4 text-gray-300 leading-6 max-w-lg">
                Let's build something amazing together. If you have a project
                idea, freelance work, or any questions, feel free to contact me.
                I'm always open to new opportunities and collaborations, and
                I'll get back to you as soon as possible.
              </p>

              <div className="max-w-lg h-0.5 bg-gray-500 rounded-full mt-3"></div>

              {/* contact */}
              <div className="grid grid-cols-1 gap-3 mt-20">
                {/* Email */}
                <div className="flex items-center gap-4 ">
                  <div className="w-14 h-14 rounded-full bg-gray-500/15 flex items-center justify-center">
                    <MdOutlineMail className="text-2xl text-[#cf03cf]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="text-sm lg:text-lg font-semibold text-white">
                      <a
                        href="mailto:harshchetanchauhan@gmail.com "
                        className="hover:text-[#cf03cf]/60 hover:underline transition-colors duration-300"
                      >
                        harshchetanchauhan@gmail.com
                      </a>
                    </p>
                  </div>
                </div>
                <div className="w-90 h-0.5 rounded-full mt-3 bg-gray-500 "></div>
                {/* phone */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gray-500/15 flex items-center justify-center">
                    <IoMdCall className="text-2xl text-[#cf03cf]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Phono</p>
                    <p className="text-sm lg:text-lg font-semibold text-white">
                      <a
                        href="tel:+918758609930"
                        className="hover:text-[#cf03cf] hover:underline transition-colors duration-300"
                      >
                        {" "}
                        +91 87586 09930
                      </a>
                    </p>
                  </div>
                </div>
                <div className="w-90 h-0.5 rounded-full mt-3 bg-gray-500 "></div>
                {/* Location */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gray-500/15 flex items-center justify-center">
                    <CiLocationOn className="text-2xl text-[#cf03cf]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="text-sm lg:text-lg font-semibold text-white">
                      Surat, Gujarat
                    </p>
                  </div>
                </div>
                <div className="w-90 h-0.5 rounded-full mt-3 bg-gray-500 "></div>
              </div>
            </div>
            {/* Message form */}
            <div>
              <form action="" ref={form} onSubmit={sendEmail} className="mt-10">
                <div className="bg-gray-800/40 backdrop-blur-md border border-white/10 rounded-2xl p-6">
                  <h1 className="text-lg font-semibold text-white">
                    send me a message
                  </h1>
                  <div className="flex gap-3 mt-6">
                    <input
                      type="text"
                      name="user_name"
                      placeholder="Your Name"
                      required
                      className="w-full bg-gray-800  text-white border border-gray-800 py-3 px-5 rounded-2xl focus:outline-none  "
                    />
                    <input
                      type="Email"
                      required
                      name="user_email"
                      placeholder="Your Email"
                      className="w-full bg-gray-800 text-white border border-gray-800 py-3 px-5 rounded-2xl focus:outline-none  "
                    />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Subject"
                    name="subject"
                    className="w-full bg-gray-800 text-white border border-gray-800 py-3 px-5 rounded-2xl focus:outline-none  mt-8"
                  />
                  <textarea
                    name="message"
                    placeholder="Write your message..."
                    rows={6}
                    className="w-full bg-gray-800 text-white border border-gray-800 py-3 px-5 rounded-2xl focus:outline-none  mt-8"
                  ></textarea>

                  <button type="submit">
                    <div className="flex  gap-2 bg-[#cf03cf]/70 hover:bg-[#cf03cf] text-white   py-3 px-5 rounded-xl focus:outline-none  mt-8  transition-colors duration-500  hover:scale-105">
                      send Message
                      <GoArrowRight className="text-2xl " />
                    </div>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Contact;
