import CasesList from '@/components/categories/CasesList'
import universidadesJson from "@/assets/json/Universidades.json"

const pageUniversity = () => {
    return (
        <div className="pt-28">
            <CasesList universidades={universidadesJson} />
        </div>
    )
}

export default pageUniversity