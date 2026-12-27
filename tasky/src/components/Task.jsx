import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';
import DoneIcon from '@mui/icons-material/Done';


const Task = (props) => {

     const priorityColor = () => {
        switch (props.priorityLevel) {
            case "High":
                return "red";
            case "Medium":
                return "#e0a828"; // amber
            case "Low":
                return "green";
            default:
                return "grey";
        }
    };
    return (

<Grid
  key={props.id}
  size={{ xs: 12, sm: 6, md: 4 }}

>
  <Card
    sx={{
      backgroundColor: props.done ? 'lightgrey' : '#2E78AD',
      padding: '20px'
    }}
  >
  <CardHeader
  title={props.title}
  sx={{
    backgroundColor: 'white',
    borderRadius: '3px',
    padding: '20px',
    textAlign: 'center',
  }}

  slotProps={{
    title: {
      sx: {
        fontWeight: 'bold',
        fontSize: '2.5em',
        color: '#2E78AD',
      },
    },
  }}
/>

    <CardContent>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'baseline',
          mb: 2,
          padding: '20px'
        }}
      >
        <Typography
          component="p"
          variant="subtitle2"
          color="text.primary"
          sx= {{ fontWeight: 'bold', color: 'white' }}
        >
          Due: {props.deadline}
        </Typography>
      </Box>

      <Typography
        component="p"
        variant="subtitle1"
        align="center"
    
        sx={{ fontStyle: 'italic', color: 'white' }}
      >
        {props.description}
      </Typography>
      
      <Typography
        component="p"
        variant="subtitle1"
        align="center"
        sx={{
          fontWeight: 'bold',
          color: priorityColor(),
            marginTop: '10px',
        }}
      >
        Priority: {props.priorityLevel}
      </Typography>

    </CardContent>

    <CardActions
      sx={{
        justifyContent: 'space-between',
        padding: '20px'
      }}
    >
      <Button
        variant="contained"
        size="small"
        color="success"
        startIcon={<DoneIcon />}
        onClick={props.markDone}
      >
        Done
      </Button>

      <Button
        variant="outlined"
        size="small"
        color="error"
        startIcon={<DeleteIcon />}
        onClick={props.deleteTask}
      >
        Delete
      </Button>
    </CardActions>
  </Card>
</Grid>

 
        
    )

}

export default Task;