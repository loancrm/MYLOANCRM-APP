export interface dashBoard {

    loading:boolean;
    error:any;
    leads:any,
    callbacks:any,
    disbursals:any,
    files:any,
    sanctions:any,
    rejections:any,
    users:any,
    active:any,
    credits:any,

    LoanLeadsCount:any,
    filesLeadsCount:any,
    creditLedsCount:any,
    sanctionsLeadsCount:any,
    disbursalsLeadsCount:any,
    RejectsCount:any,


    leadMetrics:any,
    followupMetrics:any,
    filesMetrics:any,
    filesInProgressMetrics:any,
    sanctionsMetrics:any,
    disbursalsMetrics:any,
    metricsLoading:any,
    metricsError:any,

    fipllistCount:any,
    fipList:any,
    leadsCountSourcedBy:any,
    filesCountSourcedBy:any


}