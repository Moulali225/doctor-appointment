import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ title, links }) {
  return (
    <nav className="bg-blue-600 p-4">
      <div className="container mx-auto flex gap-2 justify-around items-center text-white ">
        <h1 className="text-xl font-bold">{title}</h1>
        <ul className="flex space-x-5">
          {links.map((link, index) => (
            <li key={index}>
              <Link
                to={link.path}
                className="hover:text-blue-300"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
