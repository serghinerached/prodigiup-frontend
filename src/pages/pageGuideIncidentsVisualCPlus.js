import {styles} from '../components/ComponentCss';
import {useState, useRef,useEffect} from "react";
import { loadDataExcelCotsList } from '../components/ReadExcelFileData/ExcelLoaderCotsList';


function DivPageGuideIncidentsVisualCPlus() {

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
   return  <div style={styles.divPageGuideRequests} >
    
              <table style={{marginTop:"10px"}}>
                <tr>
                  <td style={{border:"1px solid black",textAlign:"left"}}>

                    <svg width="630" height="570" >

                      <defs>
                        {/* Flèche vers la droite (fin) */}
                        <marker
                          id="arrow-end"
                          viewBox="0 0 10 10"
                          refX="10"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto"
                        >
                          <path d="M0,0 L10,5 L0,10 z" fill="black" />
                        </marker>

                        {/* Flèche vers la gauche (début) */}
                        <marker
                          id="arrow-start"
                          viewBox="0 0 10 10"
                          refX="0"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto"
                        >
                          <path d="M10,0 L0,5 L10,10 z" fill="black" />
                        </marker>
                      </defs>

                      <polygon points="140,42 220,80 140,130 43,80" fill={"orange"} />
                      <text x="137" y="85" textAnchor="middle" fill="black">Visual C++ version
                        <tspan x="137" dy="1em">and list OK ?</tspan>
                      </text>

                      {/* voir definition plus haut*/ }
                      <line x1="219" y1="80" x2="250" y2="80" stroke="black" markerStart="url(#arrow-start)" markerEnd="url(#arrow-end)"  />


                      <rect x="250" y="55" width="62" height="40" fill="cyan" stroke="black" />
                      <text x="280" y="80" textAnchor="middle" fill="black" style={{ cursor: "pointer" }}  onClick={(e) => setForm((prev) => ({ ...prev, open:true,nameMessage: "Msg 9A" }))}>Msg 9A</text>

                      <line x1="140" y1="130" x2="140" y2="160" stroke="black" markerEnd="url(#arrow)" />
                      <rect x="105" y="160" width="62" height="40" fill="cyan" stroke="black" />
                      <text x="135" y="185" textAnchor="middle" fill="black" style={{ cursor: "pointer" }} onClick={(e) => setForm((prev) => ({ ...prev, open:true,nameMessage: "Msg 9B" }))}>Msg 9B</text>

                      <line x1="140" y1="200" x2="140" y2="222" stroke="black" markerEnd="url(#arrow)" />
                      <polygon points="140,225 235,255 140,285 45,255" fill={"orange"} />
                      <text x="140" y="260" textAnchor="middle" fill="black">Admin rights ?</text>

                      <line x1="140" y1="285" x2="140" y2="315" stroke="black" markerEnd="url(#arrow)" />
                      <rect x="105" y="315" width="70" height="40" fill="cyan" stroke="black" />
                      <text x="140" y="340" textAnchor="middle" fill="black" style={{ cursor: "pointer" }} onClick={(e) => setForm((prev) => ({ ...prev, open:true,nameMessage: "Msg 9C" }))}>Msg 9C</text>
                      
                      <line x1="140" y1="355" x2="140" y2="385" stroke="black" markerEnd="url(#arrow)" />
                      <polygon points="140,385 215,415 140,445 65,415" fill={"orange"} />
                      <text x="140" y="420" textAnchor="middle" fill="black">SUCCESS ?</text>

                      <line x1="140" y1="445" x2="140" y2="475" stroke="black" markerEnd="url(#arrow)" />
                      <rect x="110" y="480" width="70" height="40" fill="pink" stroke="black" />
                      <text x="145" y="503" textAnchor="middle" fill="black">Resolve</text>

                      <line x1="233" y1="255" x2="300" y2="255" stroke="black" markerEnd="url(#arrow)" />
                      <polygon points="375,225 450,255 375,285 300,255" fill={"orange"} />
                      <text x="375" y="260" textAnchor="middle" fill="black">Airbus site ?</text>

                      <line x1="375" y1="285" x2="375" y2="313" stroke="black" markerEnd="url(#arrow)" />
                      <rect x="340" y="315" width="70" height="40" fill="cyan" stroke="black" />
                      <text x="375" y="340" textAnchor="middle" fill="black" style={{ cursor: "pointer" }} onClick={(e) => setForm((prev) => ({ ...prev, open:true,nameMessage: "Msg 9D" }))}>Msg 9D</text>
                      
                      <line x1="450" y1="255" x2="450" y2="315" stroke="black" markerEnd="url(#arrow)" />
                      <rect x="425" y="315" width="70" height="40" fill="cyan" stroke="black" />
                      <text x="460" y="340" textAnchor="middle" fill="black" style={{ cursor: "pointer" }} onClick={(e) => setForm((prev) => ({ ...prev, open:true,nameMessage: "Msg 9E" }))}>Msg 9E</text>
                      
                      <line x1="375" y1="356" x2="375" y2="383" stroke="black" />
                      <line x1="450" y1="356" x2="450" y2="383" stroke="black" />
                      <line x1="450" y1="383" x2="145" y2="383" stroke="black" markerEnd="url(#arrow)"/>

                      <line x1="215" y1="415" x2="215" y2="480" stroke="black" markerEnd="url(#arrow)"/>
                      <rect x="200" y="480" width="70" height="40" fill="red" stroke="black" />
                      <text x="235" y="503" textAnchor="middle" fill="white">Other</text>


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

export default DivPageGuideIncidentsVisualCPlus;
