function Home() {
  const quickLinks = [
    {
      title: "Get started",
      text: "Read our getting started guide to get the most out of your Capitalmind subscription.",
    },
    {
      title: "Community",
      text: "Join the conversation on our exclusive community on Slack for Capitalmind Premium subscribers",
    },
    {
      title: "Visit website",
      text: "Keep up with our latest content on our website",
    },
  ];

  const posts = [
    {
      date: "Apr 18, 2024",
      title: "CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund",
      desc: "We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions...",
    },
    {
      date: "Apr 05, 2024",
      title: "Craftsman Automation: Poised for Growth Amid Temporary Headwinds",
      desc: "Craftsman Automation excels in making precise parts for cars and machines...",
    },
    {
      date: "Apr 03, 2024",
      title:
        "The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review",
      desc: "FY24 brought us a 42% gain in our Capitalmind Focused portfolio...",
    },
    {
      date: "Mar 27, 2024",
      title: "A Small CAD for India, Yet Again",
      desc: "India's Current Account Deficit is a mere 10 bn in the quarter...",
    },
    {
      date: "Mar 25, 2024",
      title: "Poonawalla Fincorp: One right step at a time",
      desc: "There are some winning patterns in investing that keep repeating...",
    },
    {
      date: "Mar 18, 2024",
      title:
        "CM Focused: Reducing our allocation to smallcaps & increasing cash",
      desc: "In the last few days, we have seen increased volatility in the market...",
    },
  ];

  return (
    <div className="p-6 lg:px-20">
      <h1 className="text-3xl font-semibold mb-6">Home</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {quickLinks.map((item, index) => (
          <div
            key={index}
            className="border rounded-xl p-5 shadow-sm bg-white hover:shadow-md transition"
          >
            <h3 className="font-semibold text-gray-800">{item.title}</h3>
            <p className="text-sm text-gray-600 mt-2">{item.text}</p>
          </div>
        ))}
      </div>
      <h2 className="text-xl font-semibold mb-4">Latest Posts</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {posts.map((post, index) => (
          <div key={index} className="flex flex-col">
            <span className="text-sm text-gray-500">{post.date}</span>
            <h3 className="mt-1 text-lg font-semibold text-gray-800">
              {post.title}
            </h3>
            <p className="text-gray-600 text-sm mt-2">{post.desc}</p>
            <a
              href="#"
              className="text-green-600 text-sm font-medium mt-3 hover:underline"
            >
              Read full post
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
