// function Hagg(props) {
//   return (
//     <div>
//       <h1>hello {props.name} kak dela? {props.dela}</h1>
//     </div>
//   );
// }
export default function Hagg() {
  return (
    <div className="card">
      <div className="banner"></div>

      <img src="https://randomuser.me/api/portraits/men/68.jpg" />

      <h2>Jonathan West</h2>
      <p>MEN</p>

      <button>Follow</button>

      <p>BEING COOL</p>

      <div className="stats">
        <div>
          <h3>1M</h3>
          Followers
        </div>

        <div>
          <h3>0</h3>
          Following
        </div>

        <div>
          <h3>30M</h3>
          Likes
        </div>
      </div>
    </div>
  );
}