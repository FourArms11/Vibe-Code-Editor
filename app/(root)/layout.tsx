import React from 'react'
import Header from '@/modules/home/Header'
import Footer from '@/modules/home/Footer' 


export default function Home({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </>
  );
}
