import React from 'react'
import SubjectSection from './SendEmailSection';

const SubjectPage = () => {

    const dummyProps = {
    subject: '',
    loading: false,
    updateFormData: () => {},
    description: '',
    image: null,
    emailCount: 0
  };

  return (
    <div>
        <SubjectSection {...dummyProps} />
    </div>
  )
}

export default SubjectPage