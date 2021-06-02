// import { useRouter } from 'next/router'
import { Header } from '../../components/Header';

// type Params = {
//   mailId?: string;
// };

const Mailbox = () => {
  // const router = useRouter()
  // const { mailId } = router.query as Params;

  return (
    <div className="w-screen h-screen flex flex-col overflow-hiddenn">
      <Header />
    </div>
  )
}

export default Mailbox
