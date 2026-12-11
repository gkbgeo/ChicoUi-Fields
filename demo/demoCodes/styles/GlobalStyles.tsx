import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`

  .activities-dropdown-box {
    border          :   1px solid  #7f38adf8;
    outline         :   0;
    box-shadow      :   0 0 0 0.25rem #7e38ad4d;
    border-radius   :   23px;
    
    .list-results-container {
      border-radius :   27px;

      .list-results-title {
        background    :  #7e38ad86;
        border-radius :   17px 17px 0 0;
      }

    }

    .list-results-content {
      li {
        &:hover {
          background    : #7e38ad79 !important;
          color         :   white !important;
          border-radius :   13px;
        }
      }
    }

  }

  .select-static-loading-dropdown-container {
  
    .select-static-loading-dropdown-box {
      position  : relative;
      top       : -5px;
      border    : 2px solid #7e38ad79;
      border-top: none;
    }

  }

  .select-assembly-activities-one-dropdown-container, .state-dropdown-container {
  
    .select-assembly-activities-one-dropdown-box, .state-dropdown-box  {
      position      : relative;
      top           : 2px;
      border        : 2px solid #86b7fe;
      border-radius : 4px;

      .group-li {
        padding: 5px;
      }

      .group-li.selected {
        background: #86b7fe;
      }
    }
  }
    
  .select-dyn-search-one-dropdown-container, 
  .select-dyn-search-dropdown-container {

    .dropdown-box {
      border        : 1px solid #8564bef8;
      border-radius : 12px;
      padding: 5px;

      .dropdown-filter {
        input {
          border-radius : 10px;        
        }  
      }

      .select-dropdown-options {
        border-radius : 18px;     
        padding: 5px;   
  
      .group-li {
          border-bottom : 1px solid #8564bef8;    
        }
      
      }
    }

  }


  .filtered-search-dropdown-container {
    .search-results-container {
      .title-results {
        background        : #8564bef8;
      }
    }
  }



`;