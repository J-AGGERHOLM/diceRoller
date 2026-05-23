<script>
import { fetchPost } from "../../util/fetchUtil";


let { showModal = $bindable(), username = '', password = '', role = ''} = $props();

let dialog = $state();

$effect(() => {
    if (showModal) dialog.showModal();
})

async function Save(event) {
    event.preventDefault();
    await fetchPost('/users', { username, password, role })
    dialog.close();

}

</script>


<style>

</style>