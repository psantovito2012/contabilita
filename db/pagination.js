class Pagination{

constructor(totalCount,currentPage,pageUri,perPage=2){
    this.perPage = perPage;
    this.totalCount =parseInt(totalCount);
    this.currentPage = parseInt(currentPage);
    this.previousPage = this.currentPage - 1;
    this.nextPage = this.currentPage + 1;
    this.pageCount = Math.ceil(this.totalCount / this.perPage);
    this.pageUri = pageUri;
    this.offset  = this.currentPage > 1 ? this.previousPage * this.perPage : 0;
    this.sidePages = 4;
    this.pages = false;
}

links(){
//    this.pages='<ul class="pagination pagination-md">';
    this.pages=new Array();
	
    if(this.previousPage > 0)
//        this.pages+='<li class="page-item"><a class="page-link" href="'+this.pageUri + this.previousPage+'">Previous</a></li>';
		this.pages.push({pg: this.previousPage,lbl: "Previous"});


        /*Add back links*/
        if(this.currentPage > 1){
            for (var x = this.currentPage - this.sidePages; x < this.currentPage; x++) {
                if(x > 0)
//                    this.pages+='li.page-item a.page-link(href="'+this.pageUri+x+') "'+x;
					this.pages.push({pg: x,lbl: x});
            }
        }

        /*Show current page*/
//        this.pages+='<li class="page-item active"><a class="page-link" href="'+this.pageUri+this.currentPage+'">'+this.currentPage+'</a></li>';
//        this.pages+='li.page-item.active a.page-link(href="'+this.pageUri+this.currentPage+') '+this.currentPage;
		this.pages.push({pg: this.currentPage,lbl: this.currentPage});

        /*Add more links*/
        for(x = this.nextPage; x <= this.pageCount; x++){

//            this.pages+='<li class="page-item"><a class="page-link" href="'+this.pageUri+x+'">'+x+' </a></li>';
//            this.pages+='li.page-item a.page-link(href="'+this.pageUri+x+') '+x;
			this.pages.push({pg: x,lbl: x});

            if(x >= this.currentPage + this.sidePages)
                break;
        }


        /*Display next buttton navigation*/
        if(this.currentPage + 1 <= this.pageCount)
//            this.pages+='<li class="page-item"><a class="page-link" href="'+this.pageUri+this.nextPage+'">Next</a></li>';
//            this.pages+='li.page-item a.page-link(href="'+this.pageUri+this.nextPage+') Next';
			this.pages.push({pg: this.nextPage,lbl: "Next"});

//        this.pages+='</ul>';

    return this.pages;
}
}
module.exports = Pagination;