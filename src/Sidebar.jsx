import Pic from './Hello.jpeg';

function Sidebar() {
  return (
    <div className="card text-center shadow-sm">
      <img src={Pic} className="card-img-top rounded-circle mx-auto mt-3" style={{width:"120px"}} alt="Profile"/>
      <div className="card-body">
        <h5 className="card-title">XYZ</h5>
        <p className="card-text">Web Developer | Student</p>
        <p className="card-text">Contact:902345567</p>
        <a href="#" className="btn btn-primary btn-sm m-1">LinkedIn</a>
        <a href="#" className="btn btn-dark btn-sm m-1">GitHub</a>
        <a href="#" className="btn btn-info btn-sm m-1">Twitter</a>
      </div>
    </div>
  );
}
export default Sidebar;
