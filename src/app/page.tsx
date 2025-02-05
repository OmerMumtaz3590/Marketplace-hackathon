import Feauture from '@/components/feauture'
import Mainsection from '@/components/mainsection';
import React from 'react'
import Topcategory from '@/components/topcategory'
import Newstyle from '@/components/newstyle'
import OurProduct from '@/components/ourproduct'
import Footer from '@/components/footer'
import localFont from 'next/font/local'
import "./globals.css";
import Contact from '@/components/(Contact)/contact';
import OurProductPage from '../components/(Product Page)/productone'


export default function Home() {
  return (
    <div className='m-3'>
      <Mainsection/>
      <Feauture/>
      <Topcategory/>
      <Newstyle/>
      <OurProduct/>
      <Footer/>
    </div>
  )
}
