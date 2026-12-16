import {styles} from '../components/ComponentCss';
import {useState, useRef,useEffect} from "react";
import { loadDataExcelCotsList } from '../components/ReadExcelFileData/ExcelLoaderCotsList';


function DivPageGuideIncidentsScadeLicense() {

  const [form, setForm] = useState({ open: false, nameMessage: "" });
  const popupRef  = useRef(null);
  const [excelMessagesLoad, SetExcelMessagesLoad] = useState([]);  

  // TRAITEMENT DEMARRAGE
    useEffect(() => {
      const fetchData = async () => {
        var copyData = [...await loadDataExcelCotsList()];
        SetExcelMessagesLoad(copyData);
      }
        fetchData();
    }, [])

    var workNotes = "";
    var addComments = "";

    if (form.open) {
        for (let i = 0; i < excelMessagesLoad.length; i++) {
          if (excelMessagesLoad[i][0] === null) {
            break;
          }
          if (excelMessagesLoad[i][0] === form.nameMessage) {
            workNotes = excelMessagesLoad[i][2];
          //  break;
          }
          if (excelMessagesLoad[i][0] === form.nameMessage) {
            addComments = excelMessagesLoad[i][1];
          }
        }
    }


  //-----
   return  <div style={styles.divPageGuideRequests}>
    
              <table style={{marginTop:"10px"}}>
                <tr>
                  <td style={{border:"1px solid black",textAlign:"left"}}>

                    <svg width="630" height="570" >

                      <polygon points="140,30 220,80 140,130 43,80" fill={"orange"} />
                      <text x="137" y="85" textAnchor="middle" fill="black">Version 5,6 or 19 ?</text>
                      <line x1="218" y1="80" x2="248" y2="80" stroke="black" markerEnd="url(#arrow)" /> 

                      <rect x="250" y="55" width="62" height="40" fill="red" stroke="black" />
                      <text x="280" y="80" textAnchor="middle" fill="white" style={{ cursor: "pointer" }}  >Other</text>

                      <line x1="140" y1="130" x2="140" y2="160" stroke="black" markerEnd="url(#arrow)" />
                      <rect x="105" y="160" width="62" height="40" fill="cyan" stroke="black" />
                      <text x="135" y="185" textAnchor="middle" fill="black" style={{ cursor: "pointer" }} onClick={(e) => setForm((prev) => ({ ...prev, open:true,nameMessage: "Msg 8A" }))}>Msg 8A</text>

                      <line x1="140" y1="200" x2="140" y2="222" stroke="black" markerEnd="url(#arrow)" />
                      <polygon points="140,225 267,280 150,350 6,280" fill={"orange"} />
                      <text x="135" y="277" textAnchor="middle" fill="black">ESTERELD_LICENSE_FILE<tspan x="135" dy="1em">= "29030@...p21/p22/p23 ?</tspan> </text>

                      <line x1="267" y1="280" x2="297" y2="280" stroke="black" markerEnd="url(#arrow)" />
                      <rect x="297" y="260" width="70" height="40" fill="cyan" stroke="black" />
                      <text x="330" y="285" textAnchor="middle" fill="black" style={{ cursor: "pointer" }} onClick={(e) => setForm((prev) => ({ ...prev, open:true,nameMessage: "Msg 8B" }))}>Msg 8B</text>
                      <line x1="320" y1="299" x2="320" y2="409" stroke="black" markerEnd="url(#arrow)" />

                      <line x1="150" y1="350" x2="150" y2="376" stroke="black" markerEnd="url(#arrow)" />

                      <polygon points="320,410 380,450 320,480 250,440" fill={"orange"} />
                      <text x="315" y="450" textAnchor="middle" fill="black">SUCCESS ?</text>

                      <line x1="320" y1="480" x2="192" y2="500" stroke="black" markerEnd="url(#arrow)" />

                      <rect x="115" y="380" width="70" height="40" fill="cyan" stroke="black" />
                      <text x="150" y="405" textAnchor="middle" fill="black" style={{ cursor: "pointer" }} onClick={(e) => setForm((prev) => ({ ...prev, open:true,nameMessage: "Msg 8C" }))}>Msg 8C</text>
                      
                      <line x1="186" y1="400" x2="310" y2="410" stroke="black" markerEnd="url(#arrow)" />
                      
                      <rect x="120" y="480" width="70" height="40" fill="pink" stroke="black" />
                      <text x="155" y="503" textAnchor="middle" fill="black">Resolve</text>

                      <line x1="378" y1="450" x2="410" y2="450" stroke="black"  />
                      <line x1="410" y1="450" x2="410" y2="70" stroke="black"  />
                      <line x1="410" y1="70" x2="315" y2="70" stroke="black" markerEnd="url(#arrow)" />

                      <defs>
                        <marker id="arrow" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto">
                          <path d="M0,0 L0,6 L9,3 z" fill="black" />
                        </marker>
                      </defs>
                    </svg>

                </td>

                  <td style={{border:"1px solid black",verticalAlign:"top"}}>

                    <div ref={popupRef}>
                      {form.open && ( // si form.open = true
                        <div >        
                          <table >
                            <tr>
                              <td style={{paddingLeft:"3px",...styles.td1Messages}}>Message</td> <td style={styles.td2Messages}>{form.nameMessage}</td>
                            </tr>
                            <tr>
                              <td style={{paddingLeft:"3px",...styles.td1Messages}}>Work notes</td> <td style={{fontSize: "12px", ...styles.td2Messages }}>{workNotes}</td>
                            </tr>
                            <tr>
                              <td style={{paddingLeft:"3px",...styles.td1Messages}}>Add. comments</td> <td style={{fontSize: "12px", ...styles.td2Messages }}>{addComments}</td>
                            </tr>
                          </table>

                          <button onClick={() => setForm(false,"")} >Fermer</button>

                        </div>
                      )}
                    </div>

                  </td>

                </tr>
              </table>
            </div>
                           
}

export default DivPageGuideIncidentsScadeLicense;
