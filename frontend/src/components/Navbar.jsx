
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom';
import profileImmg from '../assets/profile.jpg';
import logo from '../assets/logo.png';

const navigation = [
  { name: '', href: '#', current: true },
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Navbar() {
  return (
    <Disclosure as="nav" className="bg-white/95 backdrop-blur-lg shadow-lg border-b border-gray-200/50 sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-18 items-center justify-between">
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            {/* Mobile menu button - Enhanced */}
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-xl p-2.5 text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-blue-700 focus:ring-2 focus:ring-blue-500 focus:outline-hidden focus:ring-inset transition-all duration-200 transform hover:scale-105">
              <span className="absolute -inset-0.5" />
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
              <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
            </DisclosureButton>
          </div>
          
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            {/* Enhanced Logo Section */}
            <div className="flex shrink-0 items-center group">
              <div className="relative">
                <div className="absolute inset-0  rounded-xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="relative p-2.5 rounded-xl cursor-pointer ">
                  <img
                    alt="Email Service"
                    src={logo}
                    className="h-14 w-auto"
                  />
                </div>
              </div>
              <div className="ml-3 hidden sm:block">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  SwiftMailer
                </h1>
                <p className="text-sm text-gray-500 font-medium">Bulk Email Service</p>
              </div>
            </div>
            
            {/* Enhanced Navigation */}
            <div className="hidden sm:ml-8 sm:block">
            
            </div>
          </div>
          
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
            {/* Notifications Icon */}
            <button className="relative rounded-xl bg-gray-50 p-2 text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105 mr-3">
              <span className="absolute -inset-1.5" />
             
             
              
            </button>

            {/* Enhanced Profile dropdown */}
            <Menu as="div" className="relative ml-3">
              <MenuButton className="relative flex items-center rounded-xl bg-gradient-to-r from-gray-50 to-blue-50 p-1 text-sm focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 transform hover:scale-105 group">
                <span className="absolute -inset-1.5" />
                <div className="flex items-center space-x-3 px-2 py-1">
                  <img
                    alt="Profile"
                    src={profileImmg}
                    className="size-12 rounded-full border-2 border-white shadow-md group-hover:border-blue-200 transition-colors duration-200"
                  />
                  <div className="hidden sm:block text-left">
                    <p className="text-base font-semibold text-gray-900 group-hover:text-blue-700 transition-colors duration-200">
                     Yash Raj Rao
                    </p>
                    <p className="text-sm text-gray-500">
                      yashrajrao22@gmail.com
                    </p>
                  </div>
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </MenuButton>

            
            </Menu>
          </div>
        </div>
      </div>

      {/* Enhanced Mobile Panel */}
      <DisclosurePanel className="sm:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200/50">
        {/* <div className="space-y-2 px-4 pt-3 pb-4">
          {navigation.map((item) => (
            <DisclosureButton
              key={item.name}
              as="a"
              href={item.href}
              aria-current={item.current ? 'page' : undefined}
              className={classNames(
                item.current 
                  ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border-l-4 border-blue-600 shadow-sm' 
                  : 'text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50 hover:text-blue-700',
                'flex items-center rounded-xl px-4 py-3 text-base font-semibold transition-all duration-200',
              )}
            >
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {item.name}
            </DisclosureButton>
          ))}
        </div> */}
      </DisclosurePanel>
    </Disclosure>
  )
}