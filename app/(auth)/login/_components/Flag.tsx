import React from "react"

interface FlagProps {
  flagSrc: string
  btnText: string
}

const Flag: React.FC<FlagProps> = ({ flagSrc, btnText }: any) => {
  return (
    <li>
      <figure className="flag">
        <img src={flagSrc} alt="Country Flag" loading="lazy" />
      </figure>
      <button type="button" className="btn rounded-pill cta-btn px-4 py-2">
        {btnText}
      </button>
    </li>
  )
}
export default Flag