import UserMHeader from "./components/userTopNav/userMHeader"
import UserBody from './components/UserBody'





export default function Users() {
    return (
        <div className='h-[93vh]  flex flex-col'>
            <div className='h-fit'>
                <UserMHeader heading="Users" ptext="This is an example text " />
            </div>
            <div className='overflow-auto grow w-full '>
                <UserBody />
            </div>
        </div>
    )
}