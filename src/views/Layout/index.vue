<template>
    <div>
        <LayoutNav/>
        <LayoutHeader/>
        <router-view></router-view>
        <LayoutFooter/>
    </div>
</template>
    
<script setup >
    import LayoutNav from './components/LayoutNav.vue';
    import LayoutHeader from './components/LayoutHeader.vue';
    import LayoutFooter from './components/LayoutFooter.vue';
</script>
    
<style>
    
</style>