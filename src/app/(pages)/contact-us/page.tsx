import React from "react";

function Contact() {
  return (
    <div className="bg-gray-400 flex justify-center ">
      <div className=" max-w-6xl mx-auto px-4 py-10 ">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-black">Contact Us</h2>
          <p className="text-black mt-2">
            We'd love to hear from you! Fill out the form below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <form className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-black mb-1"
                >
                  * Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="w-full border text-black bg-gray-300 border-gray-800 px-4 py-2 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-black mb-1"
                >
                  * Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="name@example.com"
                  className="w-full border text-black bg-gray-300 border-gray-800 px-4 py-2 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-black mb-1"
                >
                  * Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  placeholder="Subject"
                  className="w-full border text-black bg-gray-300 border-gray-800 px-4 py-2 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-black mb-1"
                >
                  * Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Your message..."
                  className="w-full border  text-black bg-gray-300 border-gray-800 px-4 py-2 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          <div className="border-gray-900 border bg-gray-300 rounded-lg shadow-sm p-6">
            <h5 className="text-lg font-semibold mb-4 text-gray-800">
              Our Location
            </h5>
            <iframe
              src="https://www.google.com/maps?q=kannur&output=embed"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="EC SHOPE Location Map"
              className="rounded mb-4"
            ></iframe>

            <div className="text-gray-700 space-y-2">
              <p>
                <span className="font-semibold">Email:</span>{" "}
                support@ecshope.com
              </p>
              <p>
                <span className="font-semibold">Phone:</span> +91 98765 43210
              </p>
              <p>
                <span className="font-semibold">Address:</span> 123 MG Road,
                Kochi, Kerala
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
