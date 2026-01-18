const Loader = ({ text = "Loading..." }) => {
  return (
    <div className="loader">
      <div className="spinner" aria-hidden="true"></div>
      <p className="loader-text">{text}</p>
    </div>
  );
};

export default Loader;
