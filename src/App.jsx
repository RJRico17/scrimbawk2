import './App.css';
import Header from './Components/Header';
import Entry from './Components/Entry';

function App() {

  return (
    <>
      <Header />
      <Entry 
        img="https://images.squarespace-cdn.com/content/v1/6099a9938733540b796e64bc/9fa9fdd1-c950-4ca5-a821-20c08fc0a9ec/IMG_7048.jpeg?format=750w"
        place="Ox Billiards"
        dir="https://www.google.com/maps?sca_esv=f3cd17b34e4ca754&output=search&q=ox+billiards&source=lnms&fbs=AIIjpHxU7SXXniUZfeShr2fp4giZMLQ4RPdPjLPmOakFCN7X8CDeRd7MSf3QLuh-Ogt4OB7r6nV6bE2hoevLLH3jdvrD25NpoB6BFkPu_Z6Xey2x5EBeHjO_wSEawhBoJjdhd8n930fIYVIj83Erdnu8t7XAmgt8YT3MOFVxKFSz8Pcb9Gr-CPfEFL3mVpMLGyIW2ZfljlWlrfZRIR5KbAzLDuohVWr1zg&entry=mc&ved=1t:200715&ictx=111"
        tourney="2025 US Amateur Championship Qualifier"
        desc="I played at Ox Billiards for the 2025 US Amateur Championship qualifiers on Sept 20th-21st. Ox has many 9ft tables and snooker tables as well as the best upkeep in pool tables in the Pacific Northwest"
      />
      <Entry 
        img="https://media-cdn.tripadvisor.com/media/photo-s/13/76/c3/f8/dining-room-05.jpg"
        place="Terrys Kitchen"
        dir="https://www.google.com/maps/place/Terry's+Kitchen/@47.5523244,-122.1823642,17z/data=!3m1!4b1!4m6!3m5!1s0x5490696ab55779bb:0x7c0e0f39260ac1fc!8m2!3d47.5523244!4d-122.1797893!16s%2Fg%2F11fx8qx2kp?entry=ttu&g_ep=EgoyMDI1MTAwMS4wIKXMDSoASAFQAw%3D%3D"
        tourney="Thursday Chip Tournaments"
        desc="I play at thrusday night chip tournaments at Terrys Kitchen in order to strengthen my mental and my shot making under pressure situations. So far I have won about $100 from the tournaments and I do not plan to stop."
      />
      <Entry 
        img="https://s3-media0.fl.yelpcdn.com/bphoto/THpUPxOthx6FH1nQ311mcQ/l.jpg"
        place="15th Street Bar and Grill"
        dir="https://www.google.com/maps?sca_esv=f3cd17b34e4ca754&biw=1536&bih=702&output=search&q=15th+street+grill&source=lnms&fbs=AIIjpHxU7SXXniUZfeShr2fp4giZMLQ4RPdPjLPmOakFCN7X8FIwfU3vdGLxRQZBxvuCQAmzUEidLKYlqvFXwcQ98CYOqt_31WrvOMzIk-BMjGUo5YxujBaas7QHjUhouuExTpp61PdYjoY3Oeh6Ke5VPE7dpk8o28eL3sCBsQSsHoRDQsP4GWuTNJDp_WOiDLyDWfRu07pojfQ9H8wvZeajpvo9x1p4wg&entry=mc&ved=1t:200715&ictx=111"
        tourney="APA League Night"
        desc="When not playing seriously I like to wind down by playing for fun at 15th Street. There are multiple 7ft tables and great food/people so I often look to playing pool and drinking on a friday."
      />
    </>
  )
}

export default App
