"use client";
import React from "react";
import AboutPagePagination from "../AboutComponent/AboutPagePagination";
import CommitteBanner from "../CommitteeCompositionComponent/CommitteBanner";
import BoardOfDirector from "./BoardOfDirector";
import { BoardDirector } from "@/services/types/boardDirectorType";

interface IPropsCommittee {
    directorData?: BoardDirector
}

const DirectorBoardPage = ({ directorData }: IPropsCommittee) => {

    // console.log(directorData, "---------directorData");
    // console.log(committeeData, "---------committeeData");
    const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;

    const breadcrumbData = [
        { label: "Home", href : "/" },
        { label: "Investor" , href : `${WEB_BASE_URL}/investor`},
        { label: "Board Of Director" },
    ];

    return (
        <>
            <CommitteBanner heading={"Board Of Directors"} />
            <AboutPagePagination items={breadcrumbData} />
            <BoardOfDirector boardData={directorData?.data} />
        </>
    );
}

export default DirectorBoardPage;